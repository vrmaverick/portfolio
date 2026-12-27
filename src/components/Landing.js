import React, { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { prefersReducedMotion } from "../lib/motion";

// Each quote is two explicit lines so both have the same shape and swapping
// never shifts the layout. The last word is drawn in the live accent colour.
const QUOTES = [
  [["Making", "models"], ["matter."]],
  [["Driven", "by"], ["curiosity."]],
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

  const lines = QUOTES[index];
  const total = lines.flat().length;
  let i = -1;

  return (
    <section className="landing" id="top" aria-label="Introduction">
      <p className="landing__eyebrow mono">
        <span className="dot-live" /> {profile.role}
        <span className="hide-sm">· {profile.location}</span>
      </p>

      <h1
        className={`landing__quote ${leaving ? "is-leaving" : ""}`}
        key={index}
        aria-label={lines.flat().join(" ")}
      >
        {lines.map((line, li) => (
          <span className="landing__line" key={li} aria-hidden="true">
            {line.map((word) => {
              i += 1;
              return (
                <span
                  className={`landing__word-mask ${i === total - 1 ? "landing__word-mask--accent" : ""}`}
                  key={word}
                >
                  <span
                    className={`landing__word ${i === total - 1 ? "accent" : ""}`}
                    style={{ "--i": i }}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </h1>

      <div className="landing__dots" aria-hidden="true">
        {QUOTES.map((_, k) => (
          <span key={k} className={k === index ? "is-active" : ""} />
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
