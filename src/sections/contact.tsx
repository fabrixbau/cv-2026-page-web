import { ArrowUpRight, Github, Linkedin, Mail } from "@/components/icons";
import { socialLinks } from "@/data/portfolio";

export function Contact() {
  return (
    <section className="contact" id="contact"><div className="shell contact-inner reveal">
      <p className="eyebrow"><span aria-hidden="true">{"//"}</span> Contact</p><h2>Let&apos;s build something <span>reliable.</span></h2><p>I&apos;m open to Backend Python, AWS and API integration opportunities.</p>
      <div className="contact-links"><a className="button button-primary" href={socialLinks.email}><Mail /> Email me</a><a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a><a href={socialLinks.github} target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a></div>
    </div></section>
  );
}
