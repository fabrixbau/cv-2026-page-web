import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section className="section shell" id="experience">
      <SectionHeading eyebrow="Experience" title="Building in production environments." />
      <div className="timeline">
        <article className="role reveal">
          <div className="role-meta"><time>JUN 2025 — PRESENT</time><span>METRICAS FINTECH</span></div>
          <div className="role-content">
            <p className="role-type">CURRENT ROLE</p><h3>Backend Python Developer</h3>
            <p>Backend development for financial services and card management systems using Python, AWS and external financial integrations.</p>
            <div className="impact-grid">
              <div><strong>100+</strong><h4>AWS Lambda functions</h4><p>Created, modified or maintained across cards, users, disbursements, reconciliation and internal services.</p></div>
              <div><strong>01</strong><h4>Serverless modernization</h4><p>Contributed to restructuring Lambda services with shared libraries, environment configuration and improved standards.</p></div>
              <div><strong>02</strong><h4>Validation & authorization</h4><p>Implemented controls supporting integrations with financial processors.</p></div>
              <div><strong>03</strong><h4>Observability</h4><p>Created Datadog dashboards and alerts for errors, suspicious authentication and unusual operations.</p></div>
            </div>
          </div>
        </article>
        <article className="role reveal">
          <div className="role-meta"><time>NOV 2024 — JAN 2025</time><span>WEB &amp; CODE</span></div>
          <div className="role-content"><p className="role-type">PREVIOUS ROLE</p><h3>Junior Backend Developer</h3><p>Developed Python scripts and automations for data extraction, processing and storage using web scraping and REST services.</p><ul className="tags"><li>Python</li><li>MySQL</li><li>Django</li><li>REST APIs</li><li>Git</li></ul></div>
        </article>
      </div>
    </section>
  );
}
