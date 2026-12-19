/**
 * Single source of truth for identity, positioning and contact details.
 * Everything user-visible in the title block, hero and footer comes from here.
 *
 * Positioning on this branch: full-stack engineer in TypeScript, backend-leaning.
 * Express services and Next.js front ends lead; Python and Go are supporting tools.
 */

export const profile = {
  name: "Yohannes Merga",
  /** Other spellings people search for. Used in structured data and metadata only. */
  alternateNames: ["John Merga", "johnmerga"] as string[],
  role: "Full-stack engineer · TypeScript & Node.js",
  /** Ordered by what I reach for first. */
  stackLine: "TypeScript · Node.js · Next.js · PostgreSQL · RabbitMQ · AWS",
  tagline: "Systems behind the screen",

  location: "Addis Ababa, Ethiopia",
  timezone: "UTC+3",
  status: "Open to full-stack roles",

  email: "johnmergaalex@gmail.com",
  github: "https://github.com/johnmerga",
  githubLabel: "github.com/johnmerga",
  linkedin: "https://www.linkedin.com/in/yohannes-merga-a1504a214",
  linkedinLabel: "linkedin.com/in/yohannes-merga",

  /** Lives in /public/cv so it is cache-controlled separately. */
  cvPath: "/cv/yohannes-merga-fullstack-typescript.pdf",
  revision: "v3.0",
  revisionDate: "2026-12",

  sheet: { number: "01", of: "04", title: "General arrangement" },
} as const;

export const lede = {
  /** The <mark>ed phrase is the one claim I want a reader to remember. */
  before: "I build products end to end in ",
  markOne: "TypeScript",
  middle: ", from Express services to the Next.js screens on top, and ",
  markTwo: "draw the diagram before I write the code",
  after: ", so the next engineer knows why it looks like this.",
} as const;

export const summary =
  "Nearly five years, since early 2022, across a US gaming platform, an AI recruitment " +
  "platform, a multi-tenant ERP and a bank's internal tooling. TypeScript on both sides: " +
  "Express microservices with gRPC and RabbitMQ behind them, Next.js and React in front. I " +
  "design the auth as well as the endpoints: JWT and sessions, role-based access control, " +
  "and a company-wide HashiCorp Vault rollout that I researched and ran myself. Python and Go " +
  "come out when a pipeline or a CLI is the better tool. I own what I ship, from the schema " +
  "to the dashboard that pages me.";

export interface Fact {
  key: string;
  value: string;
  /** Rendered in accent blue inside the value string. */
  accent?: string;
}

export const facts: Fact[] = [
  { key: "Experience", value: "years, since early 2022, 6 teams", accent: "~5" },
  { key: "Billing", value: "from the auto top-up I built, 6 months", accent: "$100k+" },
  { key: "Stability", value: "DB errors in the last 3 months", accent: "0" },
  { key: "Auth", value: "JWT · sessions · RBAC · Vault" },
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
  "TypeScript",
  "Node.js",
  "Express.js",
  "Next.js",
  "React",
  "Python",
  "Go",
  "FastAPI",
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
  "authentication and authorization",
  "role-based access control",
  "payments integration",
  "distributed systems",
];
