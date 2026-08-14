import { SectionHeading } from "@/components/section-heading";
import { stack, tooltips } from "@/data/portfolio";

export function Stack() {
  return (
    <section className="section section-alt" id="stack"><div className="shell">
      <SectionHeading eyebrow="Stack" title="Technologies I work with" description="A practical toolkit for developing, integrating and operating backend services." />
      <div className="stack-grid">
        {stack.map((group) => <article className="stack-group reveal" key={group.category}><h3>{group.category}</h3><ul className="tags stack-tags">{group.items.map((item) => <li key={item} tabIndex={tooltips[item] ? 0 : undefined} className={tooltips[item] ? "has-tooltip" : ""}>{item}{tooltips[item] && <span role="tooltip">{tooltips[item]}</span>}</li>)}</ul></article>)}
      </div>
      <div className="certifications reveal"><p className="eyebrow"><span aria-hidden="true">{"//"}</span> Certifications</p><div><article><span>AWS</span><h3>AWS Certified Cloud Practitioner</h3></article><article><span>AWS</span><h3>AWS Certified AI Practitioner</h3></article><article><span>4G</span><h3>Cybersecurity Specialist</h3><p>4Geeks Academy</p></article></div></div>
    </div></section>
  );
}
