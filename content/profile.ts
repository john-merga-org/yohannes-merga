/**
 * Single source of truth for identity, positioning and contact details.
 * Everything user-visible in the title block, hero and footer comes from here.
 */

export const profile = {
  name: "Yohannes Merga",
  /** Other spellings people search for. Used in structured data and metadata only. */
  alternateNames: ["John Merga", "johnmerga"] as string[],
  role: "Backend-focused full-stack engineer",
  /** Ordered by what I reach for first. Node leads, Python follows. */
  stackLine: "Node.js · TypeScript · NestJS · PostgreSQL · AWS",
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
  cvPath: "/cv/yohannes-merga-cv.pdf",
  revision: "v1.2",
  revisionDate: "2026-07",

  sheet: { number: "01", of: "04", title: "General arrangement" },
} as const;

export const lede = {
  /** The <mark>ed phrase is the one claim I want a reader to remember. */
  before: "I default to ",
  markOne: "Node and TypeScript",
  middle: ", reach for Python where its ecosystem wins, and ",
  markTwo: "draw the diagram before I write the code",
  after: ", so the next engineer knows why it looks like this.",
} as const;

export const summary =
  "Four-plus years across an AI recruitment platform, a gaming payments stack, an ERP " +
  "modernization and a bank's internal tooling. Solo backend owner at Mereb and frontend " +
  "team lead on the same product. Express and NestJS services are my default shape; I use " +
  "FastAPI and Celery for AI and data pipelines, and I have kept new services talking to a " +
  "legacy PHP core without breaking it. Equally comfortable tracing a Postgres connection " +
  "leak and shipping the React table that consumes the endpoint.";

export interface Fact {
  key: string;
  value: string;
  /** Rendered in accent blue inside the value string. */
  accent?: string;
}

export const facts: Fact[] = [
  { key: "Experience", value: "years across 6 teams", accent: "4+" },
  { key: "Signups", value: "after the ATS rebuild", accent: "10×" },
  { key: "Screening", value: "faster recruiter selection", accent: "4×" },
  { key: "Search", value: "faster candidate queries", accent: "80%" },
  { key: "Coverage", value: "backend tests, gated in CI", accent: "85%" },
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
  "Node.js",
  "TypeScript",
  "Express.js",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "RabbitMQ",
  "gRPC",
  "AWS",
  "payments integration",
  "distributed systems",
];
