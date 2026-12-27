import React, { useState } from "react";
import Tilt from "./Tilt";
import { profile } from "../data/portfolio";

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });

  return (
    <footer className="footer" id="contact">
      <div className="cta" data-reveal>
        <div className="cta__shine" aria-hidden="true" />
        <p className="eyebrow mono">Open to AI / ML Engineering roles</p>
        <h2 className="cta__title">Let's build something intelligent.</h2>
        <div className="cta__actions">
          <Tilt href={`mailto:${profile.email}`} variant="dark">Email Vedant ↗</Tilt>
          <Tilt as="button" type="button" onClick={copy} variant="outline-dark">
            {copied ? "Copied ✓" : "Copy Email"}
          </Tilt>
        </div>
        <div className="cta__links mono">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/-/g, "")}`}>{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="footer__base mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div className="footer__social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram" /></a>
          <a href={profile.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
