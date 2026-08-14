import { Check } from "@/components/icons";
import { FlowDiagram } from "@/components/flow-diagram";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/portfolio";

export function Work() {
  return (
    <section className="section section-alt" id="work">
      <div className="shell">
        <SectionHeading eyebrow="Selected work" title="Systems built for real operations." description="Selected backend systems and integrations I’ve worked on. Architecture shown here is intentionally conceptual." />
        <div className="projects">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.index}>
              <div className="project-main">
                <div className="project-number">PROJECT / {project.index}</div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul className="tags" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                <ul className="highlights">{project.highlights.map((item) => <li key={item}><Check />{item}</li>)}</ul>
              </div>
              <div className="project-visual">
                <div className="visual-label"><span>CONCEPTUAL FLOW</span><span>0{project.index}</span></div>
                <FlowDiagram label={`${project.title} conceptual architecture`} steps={project.flow} />
              </div>
            </article>
          ))}
        </div>
        <p className="confidentiality reveal">All project descriptions protect employer and client confidentiality. No private endpoints, proprietary architecture or production data are shown.</p>
      </div>
    </section>
  );
}
