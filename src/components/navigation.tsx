"use client";

import { useEffect, useState } from "react";
import { CloseIcon, Download, Github, Linkedin, MenuIcon } from "@/components/icons";
import { socialLinks } from "@/data/portfolio";

const navLinks = ["About", "Work", "Experience", "Stack", "Contact"];

export function Navigation() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Fabrizio Bautista, home"><span>FB</span>FABRIZIO.</a>
        <div id="mobile-navigation" className={`nav-panel ${open ? "is-open" : ""}`}>
          <div className="nav-links">
            {navLinks.map((link) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
          </div>
          <div className="nav-actions">
            <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <details className="resume-menu">
              <summary>Resume</summary>
              <div>
                <a href="/resume/resumen-en.pdf" download="Fabrizio-Bautista-Resume-EN.pdf"><span><b>EN</b> English</span><Download /></a>
                <a href="/resume/resumen-es.pdf" download="Fabrizio-Bautista-CV-ES.pdf"><span><b>ES</b> Español</span><Download /></a>
              </div>
            </details>
          </div>
        </div>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>
    </header>
  );
}
