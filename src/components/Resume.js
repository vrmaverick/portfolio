import React from "react";
import Tilt from "./Tilt";
import resumePdf from "../reports/Resume.pdf";
import resumePreview from "../images/resume-preview.webp";

const Resume = () => (
  <section className="section" id="resume">
    <h2 className="sr-only">Resume</h2>
    <div className="resume__head" data-reveal>
      <div className="resume__actions">
        <Tilt href={resumePdf} target="_blank" rel="noopener noreferrer" variant="solid">Open PDF ↗</Tilt>
        <Tilt href={resumePdf} download="Vedant_Ranade_Resume.pdf">Download ↓</Tilt>
      </div>
    </div>

    <div className="resume__frame card" data-reveal style={{ "--d": "100ms" }}>
      <a className="resume__img" href={resumePdf} target="_blank" rel="noopener noreferrer">
        <img src={resumePreview} alt="Vedant Ranade resume" loading="lazy" width="1700" height="2200" />
      </a>
    </div>
  </section>
);

export default Resume;
