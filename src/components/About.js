import React from "react";
import { about } from "../data/portfolio";

const About = () => (
  <section className="section" id="about">
    <div className="section__head" data-reveal>
      <p className="eyebrow mono">About</p>
      <h2 className="section__title">{about.heading}</h2>
    </div>

    <div className="about">
      <div className="about__copy" data-reveal style={{ "--d": "80ms" }}>
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="about__closing">{about.closing}</p>
      </div>

      <aside className="about__facts card" data-reveal style={{ "--d": "160ms" }}>
        <div>
          <p className="about__label mono">Interests</p>
          <div className="tags">
            {about.interests.map((t) => (
              <span key={t} className="tag mono">{t}</span>
            ))}
          </div>
        </div>
        <div>
          <p className="about__label mono">Outside tech</p>
          <div className="tags">
            {about.hobbies.map((t) => (
              <span key={t} className="tag mono">{t}</span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  </section>
);

export default About;
