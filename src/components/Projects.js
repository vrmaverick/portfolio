import React, { useState } from "react";
import { featuredProjects, additionalProjects, moreRepos } from "../data/portfolio";
import { useTilt } from "../lib/motion";

const ProjectCard = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const tiltRef = useTilt(3);
  const hasMore = Boolean(project.details || project.highlights);
  return (
    <article className="pcard card" data-reveal style={{ "--d": `${(index % 3) * 80}ms` }}>
      <div className="pcard__tilt" ref={tiltRef}>
        <div className="pcard__media">
          <img src={project.image} alt={project.title} loading="lazy" />
          <span className="pcard__num mono">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </div>
      <div className="pcard__body">
        <span className="mono pcard__date">{project.date || "\u00a0"}</span>
        <h3 className="card__title">{project.title}</h3>
        <p className="pcard__desc">{project.description}</p>
        {project.tags && (
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t} className="tag mono">{t}</span>
            ))}
          </div>
        )}
        {open && project.highlights && (
          <ul className="pcard__highlights xp__bullets">
            {project.highlights.map((h, k) => (
              <li key={k}>{h}</li>
            ))}
          </ul>
        )}
        {open && project.details && (
          <dl className="pcard__details">
            {project.details.map((d) => (
              <div key={d.label}>
                <dt className="mono">{d.label}</dt>
                <dd>{d.content}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="pcard__links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="link mono">
            GitHub ↗
          </a>
          {hasMore && (
            <button type="button" className="link mono" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              {open ? "Less −" : "Details +"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

const MiniCard = ({ project: p }) => {
  const [open, setOpen] = useState(false);
  return (
    <article className="mini card">
      <img src={p.image} alt="" loading="lazy" />
      <div className="mini__body">
        <h4 className="mini__title">{p.title}</h4>
        <p>{p.description}</p>
        {open && p.details && (
          <dl className="pcard__details">
            {p.details.map((d) => (
              <div key={d.label}>
                <dt className="mono">{d.label}</dt>
                <dd>{d.content}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mini__links">
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="link mono">GitHub ↗</a>
          {p.details && (
            <button type="button" className="link mono" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              {open ? "Less −" : "Details +"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [drawer, setDrawer] = useState(false);

  return (
    <section className="section" id="projects">
      <div className="section__head" data-reveal>
        <p className="eyebrow mono">Selected Projects</p>
        <h2 className="section__title">Things I've built.</h2>
      </div>

      <div className="pgrid">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

      <div className="drawer" data-reveal>
        <button type="button" className="drawer__toggle" onClick={() => setDrawer((v) => !v)} aria-expanded={drawer}>
          <span className="mono">
            {drawer ? "Hide" : "Show"} {additionalProjects.length + moreRepos.length} more repositories
          </span>
          <span className={`drawer__icon ${drawer ? "is-open" : ""}`}>+</span>
        </button>

        <div className={`drawer__panel ${drawer ? "is-open" : ""}`}>
          <div className="drawer__inner">
            <div className="drawer__grid">
              {additionalProjects.map((p) => (
                <MiniCard key={p.title} project={p} />
              ))}
            </div>
            <ul className="repo-list">
              {moreRepos.map((r) => (
                <li key={r.title}>
                  <a href={r.github} target="_blank" rel="noopener noreferrer">
                    <span>{r.title}</span>
                    <span className="mono">View code ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
