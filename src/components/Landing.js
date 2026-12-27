import React, { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { prefersReducedMotion } from "../lib/motion";

// Each quote: the last word is drawn in the live accent colour.
const QUOTES = [
  ["Making", "models", "matter."],
  ["Driven", "by", "curiosity."],
];
const HOLD_MS = 4200; // time a quote stays fully visible
const OUT_MS = 700; // exit animation length

const Landing = () => {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let outTimer;
    const cycle = setInterval(() => {
      setLeaving(true);
      outTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % QUOTES.length);
        setLeaving(false);
      }, OUT_MS);
    }, HOLD_MS + OUT_MS);
    return () => {
      clearInterval(cycle);
      clearTimeout(outTimer);
    };
  }, []);

  const words = QUOTES[index];

  return (
    <section className="landing" id="top" aria-label="Introduction">
      <p className="landing__eyebrow mono">
        <span className="dot-live" /> {profile.name}
        <span className="landing__role">· {profile.role}</span>
      </p>

      <h1 className={`landing__quote ${leaving ? "is-leaving" : ""}`} key={index} aria-live="polite">
        {words.map((word, i) => (
          <span className="landing__word-mask" key={word}>
            <span
              className={`landing__word ${i === words.length - 1 ? "accent" : ""}`}
              style={{ "--i": i }}
            >
              {word}
            </span>
          </span>
        ))}
      </h1>

      <div className="landing__dots" aria-hidden="true">
        {QUOTES.map((_, i) => (
          <span key={i} className={i === index ? "is-active" : ""} />
        ))}
      </div>

      <a href="#hero" className="landing__scroll mono">
        <span>Scroll to explore</span>
        <span className="landing__scroll-line" />
      </a>
    </section>
  );
};

export default Landing;
