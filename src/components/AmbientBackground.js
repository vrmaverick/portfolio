import React, { useEffect, useRef } from "react";
import { accentAt, prefersReducedMotion } from "../lib/motion";

// Page-wide animated backdrop, fixed behind all content:
//  - CSS glow orbs (static colours, GPU-composited transforms)
//  - a morphing, rotating dotted particle sphere on canvas. It sits behind the
//    landing quote, glides onto the hero portrait, then drifts gently down the
//    page. Every position is driven by a *smoothed* scroll value, so discrete
//    mouse-wheel steps become a continuous glide instead of jumps.
//  - twinkling dust drifting upward
const BUCKETS = 8;
const SCALE = 0.75; // canvas backing-store scale; CSS upscales, dots stay crisp enough

const smooth = (v) => {
  const k = Math.min(1, Math.max(0, v));
  return k * k * (3 - 2 * k);
};

// Page offset of an element ignoring CSS transforms (reveal animations).
const pageOffset = (el) => {
  let x = 0;
  let y = 0;
  let n = el;
  while (n) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent;
  }
  return { x, y };
};

const AmbientBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf;
    let last = performance.now();
    let lastDraw = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const anchor = { x: 0, y: 0 };
    let heroTop = 1;
    let sScroll = window.scrollY || 0;
    let cxS = null;
    let cyS = null;

    let sphere = new Float32Array(0);
    const makeSphere = () => {
      const n = w < 700 ? 1100 : 1800;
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
      const count = Math.min(40, Math.round((w * h) / 36000));
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        v: Math.random() * 0.25 + 0.05,
        r: Math.random() * 1.2 + 0.6,
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const measure = () => {
      const el = document.querySelector(".hero__portrait");
      const hero = document.querySelector(".hero");
      if (el) {
        const o = pageOffset(el);
        anchor.x = w < 820 ? w * 0.5 : o.x + el.offsetWidth / 2;
        anchor.y = o.y + el.offsetHeight / 2;
      } else {
        anchor.x = w * 0.75;
        anchor.y = h * 1.5;
      }
      heroTop = Math.max(1, hero ? pageOffset(hero).y : h);
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * SCALE);
      canvas.height = Math.round(h * SCALE);
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      makeSphere();
      makeDust();
      measure();
    };

    const onMove = (e) => {
      pointer.tx = (e.clientX / w) * 2 - 1;
      pointer.ty = (e.clientY / h) * 2 - 1;
    };

    const paths = [];

    const drawSphere = (now, s) => {
      const t = now * 0.001;
      const small = w < 820;
      const bob = 0.05 * Math.sin(t * 0.4);

      // 1) landing: centred behind the quote
      const landX = w * 0.5;
      const landY = h * (0.5 + bob);
      // 2) hero: centred on the portrait (page-anchored)
      const ax = anchor.x;
      const ay = anchor.y - s;
      // 3) beyond: starts exactly at the portrait position, then eases toward
      //    the page centre with a slow sway. Independent of page length, so
      //    opening drawers/details never shifts it.
      const ph = Math.max(0, (s - heroTop) / (h * 2.2));
      const settle = smooth(ph);
      const sway = small ? 0 : w * 0.16 * Math.sin(ph * 1.3) * settle;
      const driftX = ax + (w * (small ? 0.5 : 0.55) - ax) * settle + sway;
      const driftY = h * (0.5 + bob) + h * 0.05 * Math.sin(ph * 0.9);

      const toHero = smooth(s / heroTop);
      const toDrift = smooth((s - heroTop) / (h * 1.6));
      let cx = landX + (ax - landX) * toHero;
      let cy = landY + (ay - landY) * toHero;
      cx += (driftX - cx) * toDrift;
      cy += (driftY - cy) * toDrift;
      cx += pointer.x * 14;
      cy += pointer.y * 10;
      if (cxS === null) {
        cxS = cx;
        cyS = cy;
      }
      cxS += (cx - cxS) * 0.14;
      cyS += (cy - cyS) * 0.14;

      const base = Math.min(w, h) * (small ? 0.4 : 0.34);
      const R = base * (1.45 - 0.45 * toHero) * (1 + 0.05 * Math.sin(t * 0.5));
      if (cxS + R * 1.4 < 0 || cxS - R * 1.4 > w || cyS + R * 1.4 < 0 || cyS - R * 1.4 > h) return;

      const rotY = t * 0.18 + s * 0.0006 + pointer.x * 0.4;
      const rotX = 0.35 * Math.sin(t * 0.13) + pointer.y * 0.3;
      const cY = Math.cos(rotY);
      const sY = Math.sin(rotY);
      const cX = Math.cos(rotX);
      const sX = Math.sin(rotX);
      const focal = 2.6;

      for (let i = 0; i < BUCKETS * 2; i++) paths[i] = new Path2D();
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
        const sx = cxS + x1 * R * persp;
        const sy = cyS + y1 * R * persp;
        if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;

        const nz = py * sX + (px * sY + pz * cY) * cX;
        const rim = 1 - Math.min(1, Math.abs(nz));
        const depth = (1 - z2) * 0.5;
        const crest = Math.max(0, d - 1) * 4;
        const a = Math.min(0.95, (0.14 + rim * rim * 0.95 + crest * 0.5) * (0.5 + depth * 0.8));
        if (a < 0.05) continue;

        const b = Math.min(BUCKETS - 1, (a * BUCKETS) | 0);
        const size = 1.5 + persp * 1.1 + crest * 0.8;
        paths[b + (i % 4 === 0 ? BUCKETS : 0)].rect(sx - size / 2, sy - size / 2, size, size);
      }

      const c = accentAt(now);
      const c2 = accentAt(now, 0.2);
      // Recede once past the hero so dots don't compete with body text.
      ctx.globalAlpha = 1 - 0.5 * toDrift;
      for (let b = 0; b < BUCKETS; b++) {
        const alpha = (b + 0.5) / BUCKETS;
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
        ctx.fill(paths[b]);
        ctx.fillStyle = `rgba(${c2[0]},${c2[1]},${c2[2]},${alpha})`;
        ctx.fill(paths[b + BUCKETS]);
      }
      ctx.globalAlpha = 1;
    };

    const drawDust = (now) => {
      const c = accentAt(now);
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
    };

    const frame = (now) => {
      const dt = Math.min(64, now - last);
      last = now;

      // Exponential smoothing of scroll (~140ms time constant, frame-rate independent).
      const target = window.scrollY || 0;
      sScroll += (target - sScroll) * (1 - Math.exp(-dt / 140));
      if (Math.abs(target - sScroll) < 0.1) sScroll = target;
      const moving = Math.abs(target - sScroll) > 0.5;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // ~30fps while idle (the sphere moves slowly), full rate while gliding.
      if (moving || now - lastDraw > 32) {
        lastDraw = now;
        ctx.clearRect(0, 0, w, h);
        drawSphere(now, sScroll);
        drawDust(now);
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };

    resize();
    // Re-measure whenever layout changes (fonts, images, drawers opening).
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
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
