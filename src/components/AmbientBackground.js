import React, { useEffect, useRef } from "react";
import { accentAt, prefersReducedMotion } from "../lib/motion";

// Page-wide animated backdrop, fixed behind all content:
//  - CSS glow orbs (GPU-composited transforms, no canvas cost)
//  - a morphing, rotating dotted particle sphere drawn on canvas. At the top
//    of the page it is centred on the hero portrait; as you scroll it drifts
//    across the page.
//  - twinkling dust drifting upward
// Dots are batched into a few alpha buckets so each frame needs only a
// handful of fill calls.
const BUCKETS = 8;

const AmbientBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const anchor = { x: 0, y: 0, ok: false }; // portrait centre in page coords
    let heroTop = 0; // scroll offset at which the hero reaches the top

    let sphere = [];
    const makeSphere = () => {
      const n = w < 700 ? 1300 : 2400;
      const golden = Math.PI * (3 - Math.sqrt(5));
      sphere = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const th = golden * i;
        sphere[i * 3] = Math.cos(th) * r;
        sphere[i * 3 + 1] = y;
        sphere[i * 3 + 2] = Math.sin(th) * r;
      }
    };

    let dust = [];
    const makeDust = () => {
      const count = Math.min(45, Math.round((w * h) / 34000));
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        v: Math.random() * 0.25 + 0.05,
        r: Math.random() * 1.2 + 0.6,
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const measureAnchor = () => {
      const el = document.querySelector(".hero__portrait");
      if (!el) return;
      const r = el.getBoundingClientRect();
      anchor.x = r.left + r.width / 2;
      anchor.y = r.top + r.height / 2 + window.scrollY;
      anchor.ok = true;
      const hero = document.querySelector(".hero");
      if (hero) heroTop = hero.getBoundingClientRect().top + window.scrollY;
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w; // 1x backing store: dots are tiny, this halves fill cost on HiDPI
      canvas.height = h;
      makeSphere();
      makeDust();
      measureAnchor();
    };

    const onMove = (e) => {
      pointer.tx = (e.clientX / w) * 2 - 1;
      pointer.ty = (e.clientY / h) * 2 - 1;
    };

    const paths = [];
    const resetPaths = () => {
      for (let i = 0; i < BUCKETS * 2; i++) paths[i] = new Path2D();
    };

    const drawSphere = (now, scroll) => {
      const t = now * 0.001;
      const docH = Math.max(1, document.documentElement.scrollHeight - h);
      const prog = Math.min(1, scroll / docH);
      const small = w < 820;

      const smooth = (v) => {
        const k = Math.min(1, Math.max(0, v));
        return k * k * (3 - 2 * k);
      };
      const bob = 0.06 * Math.sin(t * 0.4);
      // Three resting places, blended by scroll position:
      //   landing  -> centred behind the quote, larger
      //   hero     -> centred on the portrait, scrolling with the page
      //   beyond   -> free drift across the page
      const landX = w * 0.5;
      const landY = h * (0.5 + bob);
      const ax = anchor.ok ? anchor.x : w * 0.77;
      const ay = anchor.ok ? anchor.y - scroll : h * 0.5;
      const driftX = w * (0.77 - 0.45 * Math.sin(prog * Math.PI));
      const driftY = h * (0.5 + bob);

      const toHero = smooth(heroTop > 0 ? scroll / heroTop : 1);
      const toDrift = smooth(heroTop > 0 ? (scroll - heroTop) / (h * 0.9) : 0);
      let cx = landX + (ax - landX) * toHero;
      let cy = landY + (ay - landY) * toHero;
      cx += (driftX - cx) * toDrift;
      cy += (driftY - cy) * toDrift;
      cx += pointer.x * 16;
      cy += pointer.y * 12;

      const base = Math.min(w, h) * (small ? 0.4 : 0.34);
      const landScale = 1.45 - 0.45 * toHero; // bigger behind the quote
      const R = base * landScale * (1 + 0.05 * Math.sin(t * 0.5));

      const rotY = t * 0.18 + scroll * 0.001 + pointer.x * 0.4;
      const rotX = 0.35 * Math.sin(t * 0.13) + pointer.y * 0.3;
      const cY = Math.cos(rotY);
      const sY = Math.sin(rotY);
      const cX = Math.cos(rotX);
      const sX = Math.sin(rotX);
      const focal = 2.6;

      resetPaths();
      const n = sphere.length / 3;
      for (let i = 0; i < n; i++) {
        const px = sphere[i * 3];
        const py = sphere[i * 3 + 1];
        const pz = sphere[i * 3 + 2];
        const d =
          1 +
          0.11 * Math.sin(px * 3.1 + t * 0.9) * Math.cos(py * 2.7 - t * 0.7) +
          0.07 * Math.sin(pz * 4.3 + py * 2.1 + t * 1.3) +
          0.04 * Math.sin((px + pz) * 7 - t * 1.7);

        const x0 = px * d;
        const y0 = py * d;
        const z0 = pz * d;
        const x1 = x0 * cY - z0 * sY;
        const z1 = x0 * sY + z0 * cY;
        const y1 = y0 * cX - z1 * sX;
        const z2 = y0 * sX + z1 * cX;

        const persp = focal / (focal + z2);
        const sx = cx + x1 * R * persp;
        const sy = cy + y1 * R * persp;
        if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;

        const nz = py * sX + (px * sY + pz * cY) * cX;
        const rim = 1 - Math.min(1, Math.abs(nz));
        const depth = (1 - z2) * 0.5;
        const crest = Math.max(0, d - 1) * 4;
        const a = Math.min(0.95, (0.12 + rim * rim * 0.95 + crest * 0.5) * (0.5 + depth * 0.8));
        if (a < 0.05) continue;

        const b = Math.min(BUCKETS - 1, (a * BUCKETS) | 0);
        const size = 1.3 + persp * 1.0 + crest * 0.8;
        paths[b + (i % 4 === 0 ? BUCKETS : 0)].rect(sx - size / 2, sy - size / 2, size, size);
      }

      const c = accentAt(now);
      const c2 = accentAt(now, 0.2);
      for (let b = 0; b < BUCKETS; b++) {
        const alpha = (b + 0.5) / BUCKETS;
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
        ctx.fill(paths[b]);
        ctx.fillStyle = `rgba(${c2[0]},${c2[1]},${c2[2]},${alpha})`;
        ctx.fill(paths[b + BUCKETS]);
      }
      return c;
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY || 0;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const c = drawSphere(now, scroll);

      const dustA = new Path2D();
      const dustB = new Path2D();
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        p.y -= p.v;
        p.x += Math.sin(now * 0.0005 + p.tw) * 0.15;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        (i % 3 === 0 ? dustA : dustB).rect(p.x, p.y, p.r * 1.6, p.r * 1.6);
      }
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},0.55)`;
      ctx.fill(dustA);
      ctx.fillStyle = "rgba(245,244,240,0.28)";
      ctx.fill(dustB);

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    // Re-measure once fonts/images settle the hero layout.
    const late = setTimeout(measureAnchor, 600);
    window.addEventListener("load", measureAnchor);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(late);
      window.removeEventListener("load", measureAnchor);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__orb ambient__orb--1" />
      <div className="ambient__orb ambient__orb--2" />
      <div className="ambient__orb ambient__orb--3" />
      <canvas ref={canvasRef} className="ambient__canvas" />
      <div className="ambient__vignette" />
      <div className="ambient__grain" />
    </div>
  );
};

export default AmbientBackground;
