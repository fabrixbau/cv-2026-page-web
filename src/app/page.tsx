import { Navigation } from "@/components/navigation";
import { About } from "@/sections/about";
import { Contact } from "@/sections/contact";
import { Experience } from "@/sections/experience";
import { Hero } from "@/sections/hero";
import { Stack } from "@/sections/stack";
import { Work } from "@/sections/work";
import { socialLinks } from "@/data/portfolio";

const structuredData = {
  "@context": "https://schema.org", "@type": "Person", name: "José Fabrizio Bautista Jiménez", alternateName: "Fabrizio Bautista", jobTitle: "Backend Python Developer", address: { "@type": "PostalAddress", addressLocality: "Mexico City", addressCountry: "MX" }, email: "mailto:jimenezbautistafa@gmail.com", sameAs: [socialLinks.github, socialLinks.linkedin], knowsAbout: ["Python", "Amazon Web Services", "REST APIs", "Serverless architecture", "PostgreSQL", "Financial technology"],
};

export default function Home() {
  return <><a className="skip-link" href="#main">Skip to content</a><Navigation /><main id="main"><Hero /><About /><Work /><Experience /><Stack /><Contact /></main><footer><div className="shell"><div><strong>Fabrizio Bautista</strong><span>Backend Python Developer · Mexico City</span></div><div><a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a><i>·</i><a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div><span>© {new Date().getFullYear()}</span></div></footer><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /></>;
}
