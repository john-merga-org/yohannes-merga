/**
 * Single source of truth for identity, positioning and contact details.
 * Everything user-visible in the title block, hero and footer comes from here.
 *
 * Positioning on this branch: Python and Go backend engineer. TypeScript stays
 * visible as the product-edge language, not the lead.
 */

export const profile = {
  name: "Yohannes Merga",
  /** Other spellings people search for. Used in structured data and metadata only. */
  alternateNames: ["John Merga", "johnmerga"] as string[],
  role: "Backend engineer · Python & Go",
  /** Ordered by what I reach for first. */
  stackLine: "Python · Go · PostgreSQL · RabbitMQ · AWS · Terraform",
  tagline: "Systems behind the screen",

  location: "Addis Ababa, Ethiopia",
  timezone: "UTC+3",
  status: "Open to backend roles",

  email: "johnmergaalex@gmail.com",
  github: "https://github.com/johnmerga",
  githubLabel: "github.com/johnmerga",
  linkedin: "https://www.linkedin.com/in/yohannes-merga-a1504a214",
  linkedinLabel: "linkedin.com/in/yohannes-merga",

  /** Lives in /public/cv so it is cache-controlled separately. */
  cvPath: "/cv/yohannes-merga-backend-python-go.pdf",
  revision: "v2.0",
  revisionDate: "2026-09",

  sheet: { number: "01", of: "04", title: "General arrangement" },
} as const;

export const lede = {
  /** The <mark>ed phrase is the one claim I want a reader to remember. */
  before: "I build backend systems in ",
  markOne: "Python and Go",
  middle: ", keep TypeScript for the product edge, and ",
  markTwo: "draw the diagram before I write the code",
  after: ", so the next engineer knows why it looks like this.",
} as const;

export const summary =
  "Four years across a real-money poker platform, an AI recruitment platform, a multi-tenant " +
  "ERP and a bank's internal tooling. Python for services: FastAPI and Django APIs, Kafka and " +
  "Celery workers, a GPT-4 extraction pipeline. Go for the tooling that keeps production " +
  "honest: a Terraform provisioning CLI, a MySQL-to-ClickHouse cold-data pipeline and an " +
  "open-source AWS Encryption SDK wrapper backed by HashiCorp Vault. I own the systems I " +
  "ship, from schema and queue design to the dashboards that page me.";

export interface Fact {
  key: string;
  value: string;
  /** Rendered in accent blue inside the value string. */
  accent?: string;
}

export const facts: Fact[] = [
  { key: "Experience", value: "years, 6 teams, 3 countries remote", accent: "4" },
  { key: "Payments", value: "per month, ~1,000 tx/day, KYC/AML", accent: "$100k" },
  { key: "Stability", value: "DB errors in the last 3 months", accent: "0" },
  { key: "Observability", value: "services on self-hosted ClickHouse", accent: "20+" },
  { key: "Team", value: "engineers led, 10+ mentored", accent: "4" },
  { key: "Remote for", value: "USA · Kuwait · Slovenia" },
];

export interface EducationEntry {
  institution: string;
  qualification: string;
  when: string;
  where?: string;
  note?: string;
}

export const education: EducationEntry[] = [
  {
    institution: "Addis Ababa University",
    qualification: "BSc, Software Engineering",
    when: "2017 – 2022",
    where: "Addis Ababa, Ethiopia",
  },
  {
    institution: "ALX",
    qualification: "Software Engineering Programme",
    when: "2021 – 2022",
    note: "12-month intensive, backend specialisation",
  },
];

/** Feeds schema.org `knowsAbout`. Keep it to things with production evidence. */
export const knowsAbout: string[] = [
  "Python",
  "Go",
  "FastAPI",
  "Django",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "MySQL",
  "ClickHouse",
  "Redis",
  "RabbitMQ",
  "Kafka",
  "gRPC",
  "AWS",
  "Terraform",
  "HashiCorp Vault",
  "payments integration",
  "distributed systems",
];
