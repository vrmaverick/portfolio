import React, { useState } from "react";
import Tilt from "./Tilt";
import { profile, about } from "../data/portfolio";
import portrait from "../images/profile.jpeg";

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
          <p className="hero__about" data-reveal style={{ "--d": "260ms" }}>{about.short}</p>
          <div className="hero__actions" data-reveal style={{ "--d": "300ms" }}>
            <Tilt href="#experience" variant="solid" className="hide-sm">Experience ↓</Tilt>
            <Tilt href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</Tilt>
            <Tilt href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</Tilt>
            <Tilt as="button" type="button" onClick={copyEmail} className="mono-btn hide-sm">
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
            <figcaption className="hero__caption mono">
              <span className="dot-live" /> Open to AI / ML roles
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
