export type Project = {
  index: string;
  title: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  flow: string[];
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Financial Reconciliation Platform",
    summary:
      "Designed and implemented a Lambda-based backend for a financial reconciliation platform, applying hexagonal architecture to keep core workflows isolated and maintainable.",
    technologies: ["Python", "AWS Lambda", "PostgreSQL", "S3", "REST APIs", "Hexagonal Architecture"],
    highlights: ["File ingestion and processing", "REST endpoints and persistence", "Presigned URLs and receipts", "Movement states and reconciliation", "Automated tests"],
    flow: ["File", "S3", "Processing Lambda", "Validation", "PostgreSQL", "Reconciliation"],
  },
  {
    index: "02",
    title: "Payment Processor Migration",
    summary:
      "Contributed to the technical implementation of a critical card migration between payment processors while maintaining operational continuity and data integrity.",
    technologies: ["Python", "AWS", "Database Migration", "Financial APIs", "Validation"],
    highlights: ["Card and cardholder migration", "Status and database updates", "Request validation", "Response normalization", "Migration verification"],
    flow: ["Processor A", "Validation Layer", "Migration Process", "Processor B"],
  },
  {
    index: "03",
    title: "Banking API Integration",
    summary:
      "Built backend integration logic for financial APIs, including validation, authentication support, technical documentation, API testing and secure configuration handling.",
    technologies: ["Python", "REST APIs", "Authentication", "Postman", "Encryption", "AWS"],
    highlights: ["Request validation", "Authentication support", "Secure configuration", "API testing", "Technical documentation"],
    flow: ["Backend", "Authentication", "Validation", "Bank API", "Response Processing"],
  },
];

export const stack = [
  { category: "Backend", items: ["Python", "REST APIs", "SOAP", "FastAPI", "Django", "Hexagonal Architecture"] },
  { category: "AWS / Serverless", items: ["AWS Lambda", "API Gateway", "S3", "RDS", "IAM", "Secrets Manager", "KMS", "CloudWatch"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "SQL"] },
  { category: "Observability", items: ["Datadog", "CloudWatch"] },
  { category: "Development", items: ["Git", "Bitbucket", "Postman", "DBeaver", "Linux", "VS Code", "Cursor"] },
];

export const tooltips: Record<string, string> = {
  Python: "Backend development",
  "AWS Lambda": "Serverless compute",
  PostgreSQL: "Relational databases",
  Datadog: "Observability & monitoring",
};

export const socialLinks = {
  github: "https://github.com/fabrixbau",
  linkedin: "https://www.linkedin.com/in/fabrizio-bautista-jim%C3%A9nez",
  email: "mailto:jimenezbautistafa@gmail.com",
};
