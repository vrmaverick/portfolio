import React from "react";
import { experiences } from "../data/portfolio";

const Logo = ({ company, logo, monogram }) => (
  <div className="xp__logo">
    {logo ? <img src={logo} alt={`${company} logo`} /> : <span>{monogram}</span>}
  </div>
);

const Experience = () => (
  <section className="section" id="experience">
    <div className="section__head" data-reveal>
      <p className="eyebrow mono">01 / Experience</p>
      <h2 className="section__title">Where I've shipped.</h2>
    </div>

    <div className="xp">
      {experiences.map((exp, i) => (
        <article key={exp.company} className="xp__card card" data-reveal style={{ "--d": `${i * 90}ms` }}>
          <Logo {...exp} />
          <div className="xp__body">
            <h3 className="xp__company">{exp.company}</h3>
            {exp.roles.map((role) => (
              <div key={role.title + role.duration} className="xp__role">
                <div className="xp__role-head">
                  <h4 className="card__title">{role.title}</h4>
                  <span className="mono xp__date">{role.duration}</span>
                </div>
                <ul className="xp__bullets">
                  {role.bullets.map((b, k) => (
                    <li key={k}>{b}</li>
                  ))}
                </ul>
                <div className="tags">
                  {role.tags.map((t) => (
                    <span key={t} className="tag mono">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
