import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from "@/components/icons";
import { FlowDiagram } from "@/components/flow-diagram";
import { socialLinks } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="hero shell" id="top">
      <div className="hero-copy">
        <p className="availability"><i /> Available for backend opportunities</p>
        <p className="hero-kicker">BACKEND PYTHON DEVELOPER</p>
        <h1>FABRIZIO<br /><span>BAUTISTA</span></h1>
        <p className="hero-lede">I build reliable backend systems, financial integrations and serverless solutions on AWS.</p>
        <ul className="hero-stack" aria-label="Primary technologies">
          {[
            "Python", "AWS", "APIs", "PostgreSQL", "Serverless"
          ].map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">View my work <ArrowDown /></a>
          <div className="resume-buttons" aria-label="Download resume">
            <a className="button button-secondary" href="/resume/resumen-en.pdf" download="Fabrizio-Bautista-Resume-EN.pdf"><Download /> Resume EN</a>
            <a className="button button-secondary" href="/resume/resumen-es.pdf" download="Fabrizio-Bautista-CV-ES.pdf"><Download /> CV ES</a>
          </div>
        </div>
        <div className="hero-socials">
          <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a>
        </div>
      </div>
      <div className="hero-system" aria-label="Conceptual serverless system architecture">
        <div className="system-topline"><span>system.architecture</span><span className="system-status"><i /> operational</span></div>
        <FlowDiagram label="Serverless system flow" steps={["Client", "API Gateway", "AWS Lambda", "PostgreSQL", "External APIs"]} />
        <div className="system-footer"><span>region: us-east-1</span><span>runtime: python</span></div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown /></a>
    </section>
  );
}
