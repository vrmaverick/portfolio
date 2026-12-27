import React from "react";
import { education, reports, stack } from "../data/portfolio";

const AlabasterBand = () => (
  <section className="band" data-reveal>
    <div className="band__inner">
      <div className="band__block" id="education">
        <p className="eyebrow mono">Education</p>
        <h2 className="section__title">Where I studied.</h2>
        <div className="edu">
          {education.map((e) => (
            <div key={e.school} className="edu__item">
              <div className="edu__head">
                <span className="mono edu__gpa">GPA {e.gpa}</span>
                <h3 className="card__title">{e.degree}</h3>
              </div>
              <p className="edu__school">
                {e.school} <span className="mono">· {e.duration}</span>
              </p>
              <p className="edu__desc">{e.description}</p>
              <ul className="xp__bullets edu__bullets">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="band__split">
        <div className="band__block" id="reports">
          <p className="eyebrow mono">Technical Reports</p>
          <h2 className="section__title">Deep dives.</h2>
          <ul className="reports">
            {reports.map((r, i) => (
              <li key={r.title}>
                <a href={r.file} target="_blank" rel="noopener noreferrer">
                  <span className="mono reports__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="reports__t">{r.title}</span>
                  <span className="mono reports__pdf">PDF ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="band__block" id="stack">
          <p className="eyebrow mono">Core Stack</p>
          <h2 className="section__title">What I work with.</h2>
          <div className="stack">
            {stack.map((s) => (
              <div key={s.group} className="stack__group">
                <h4 className="mono">{s.group}</h4>
                <p>{s.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AlabasterBand;
