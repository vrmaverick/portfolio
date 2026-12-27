import React, { useEffect, useRef, useState } from "react";
import Tilt from "./Tilt";
import { profile, about } from "../data/portfolio";
import { accentAt, rgb, prefersReducedMotion } from "../lib/motion";
import portrait from "../images/profile.jpeg";

// Halftone dot "floor" under the hero: dot sizes ride travelling sine
// waves and the cursor sends out a ripple. Only the lower band is drawn
// (the top is masked out anyway), dots are batched by size, and the loop
// pauses whenever the hero is off-screen.
const DotWave = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const gap = 22;
    const LEVELS = 6;
    const mouse = { x: -1e4, y: -1e4 };

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w;
      canvas.height = h;
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };

    const draw = (now) => {
      raf = 0;
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);
      const paths = Array.from({ length: LEVELS }, () => new Path2D());
      const y0 = h * 0.4;
      for (let y = y0; y < h; y += gap) {
        const fadeY = (y - y0) / (h - y0);
        for (let x = gap / 2; x < w; x += gap) {
          const wave =
            Math.sin(x * 0.012 + t * 1.1) * 0.5 +
            Math.sin(y * 0.018 - t * 0.8 + x * 0.004) * 0.35 +
            Math.sin((x + y) * 0.007 + t * 0.6) * 0.3;
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const md2 = dx * dx + dy * dy;
          let ripple = 0;
          if (md2 < 67600) {
            const md = Math.sqrt(md2);
            ripple = Math.cos(md * 0.05 - t * 6) * (1 - md / 260) * 0.9;
          }
          const v = Math.max(0, (wave + ripple + 0.6) / 2.2) * (0.4 + fadeY * 0.6);
          const lvl = Math.min(LEVELS - 1, (v * LEVELS) | 0);
          if (lvl < 1) continue;
          const r = lvl * 0.7;
          paths[lvl].rect(x - r, y - r, r * 2, r * 2);
        }
      }
      const c = accentAt(now);
      for (let l = 1; l < LEVELS; l++) {
        ctx.fillStyle = rgb(c, 0.2 + (l / LEVELS) * 0.6);
        ctx.fill(paths[l]);
      }
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />;
};

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero__stage">
      <DotWave />
      <div className="hero__inner">
        <div className="hero__copy">
          <div className="hero__meta" data-reveal>
            <span className="mono">{profile.location}</span>
            <span className="hero__badge mono">
              <span className="dot-live" /> {profile.badge}
            </span>
          </div>
          <h2 className="hero__name" data-reveal style={{ "--d": "80ms" }}>
            Vedant Ranade<span className="accent">.</span>
          </h2>
          <p className="hero__role mono" data-reveal style={{ "--d": "160ms" }}>{profile.role}</p>
          <p className="hero__summary" data-reveal style={{ "--d": "220ms" }}>{profile.summary}</p>
          <div className="hero__actions" data-reveal style={{ "--d": "300ms" }}>
            <Tilt href="#experience" variant="solid">Experience ↓</Tilt>
            <Tilt href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</Tilt>
            <Tilt href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</Tilt>
            <Tilt as="button" type="button" onClick={copyEmail} className="mono-btn">
              {copied ? "Copied ✓" : profile.email}
            </Tilt>
          </div>
        </div>

        <div className="hero__portrait-wrap" data-reveal style={{ "--d": "200ms" }}>
          <div className="hero__halo" />
          <figure className="hero__portrait">
            <span className="hero__corner hero__corner--tl" />
            <span className="hero__corner hero__corner--br" />
            <div className="hero__photo">
              <img src={portrait} alt="Portrait of Vedant Ranade" />
            </div>
            <figcaption className="hero__caption">
              <span className="mono">{profile.name}</span>
              <span className="hero__status mono">
                <span className="dot-live" /> Open to roles
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="hero__scroll mono" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
      </div>

      <div className="hero__about" data-reveal>
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="hero__goal">
          <span className="mono eyebrow-inline">Now</span> {about.goal}
        </p>
      </div>
    </section>
  );
};

export default Hero;
