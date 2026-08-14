import { SectionHeading } from "@/components/section-heading";
import Image from "next/image";

export function About() {
  return (
    <section className="section shell" id="about">
      <SectionHeading eyebrow="About" title="Backend thinking, production focus." />
      <div className="about-grid reveal">
        <div className="about-copy">
          <p>I&apos;m a Backend Python Developer based in Mexico City with experience building and maintaining financial systems, serverless applications and API integrations.</p>
          <p>I enjoy understanding how systems communicate, improving existing services and building backend solutions that are easier to maintain, monitor and scale.</p>
        </div>
        <div className="about-profile">
          <figure className="profile-photo">
            <Image src="/resume/foto_perfil.jpeg" alt="Fabrizio Bautista" width={986} height={1316} sizes="(max-width: 720px) 38vw, 160px" />
            <figcaption><i /> Open to opportunities</figcaption>
          </figure>
          <dl className="facts">
            <div><dt>Location</dt><dd>Mexico City, Mexico</dd></div>
            <div><dt>Spanish</dt><dd>Native</dd></div>
            <div><dt>English</dt><dd>B2 — Upper intermediate</dd></div>
            <div><dt>Focus</dt><dd>Backend · Fintech · AWS</dd></div>
          </dl>
        </div>
      </div>
      <div className="terminal reveal" aria-label="Developer profile summary">
        <div className="terminal-bar"><i /><i /><i /><span>fabrizio — profile</span></div>
        <div className="terminal-body">
          <div><span className="prompt">❯</span> <span className="command">whoami</span></div>
          <p>Fabrizio Bautista<br /><span>Backend Python Developer · Mexico City</span></p>
          <div><span className="prompt">❯</span> <span className="command">focus</span></div>
          <p>Python <b>·</b> AWS <b>·</b> APIs <b>·</b> Serverless <b>·</b> Fintech</p>
        </div>
      </div>
    </section>
  );
}
