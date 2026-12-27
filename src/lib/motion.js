import { useEffect, useRef } from "react";

// 60s ambient cycle: Coral -> Emerald -> Teal -> Amber -> Indigo -> Coral
const STOPS = [
  [240, 74, 46],
  [34, 197, 139],
  [20, 184, 166],
  [245, 158, 11],
  [129, 140, 248],
];
export const CYCLE_MS = 60000;

const start = typeof performance !== "undefined" ? performance.now() : 0;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Returns [r,g,b] for the shared accent at time `now` (ms), optionally phase-shifted (0..1).
export function accentAt(now, phase = 0) {
  const p = ((((now - start) / CYCLE_MS + phase) % 1) + 1) % 1;
  const seg = p * STOPS.length;
  const i = Math.floor(seg);
  const f = seg - i;
  const e = f * f * (3 - 2 * f); // smoothstep between stops
  const a = STOPS[i];
  const b = STOPS[(i + 1) % STOPS.length];
  return [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * e));
}

export const rgb = (c, alpha = 1) => `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;

// Pushes the live accent into CSS custom properties about once a second (the
// cycle is 60s, so steps are invisible). Updates are skipped while the page is
// scrolling, because changing :root variables restyles the whole document.
export function useAccentCycle() {
  useEffect(() => {
    const root = document.documentElement;
    let lastScroll = 0;
    const onScroll = () => {
      lastScroll = performance.now();
    };
    const apply = () => {
      const now = performance.now();
      if (now - lastScroll < 200) return;
      const c = accentAt(now);
      root.style.setProperty("--accent-live", rgb(c));
      root.style.setProperty("--accent-rgb", c.join(","));
      root.style.setProperty("--accent-2-rgb", accentAt(now, 0.2).join(","));
    };
    apply();
    const id = setInterval(apply, 1000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}

// Pointer-tracking 3D tilt + spotlight sheen for buttons/cards.
export function useTilt(max = 7) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let r = null;
    const enter = () => {
      r = el.getBoundingClientRect();
    };
    const move = (e) => {
      if (!r) r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.transform = `perspective(500px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg) translateY(-2px)`;
    };
    const leave = () => {
      r = null;
      el.style.transform = "";
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);
  return ref;
}

// Reveal-on-scroll: adds .is-visible when the element enters the viewport.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}
