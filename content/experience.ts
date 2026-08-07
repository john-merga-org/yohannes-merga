/**
 * Build log. Merged from both CV revisions: the prose scope comes from the
 * full-stack CV, the quantified outcomes come from the v1.2 CV, which states
 * how each number was measured.
 */

export interface Chip {
  label: string;
  /** Highlighted chips are the two or three technologies that defined the role. */
  hot?: boolean;
}

export interface Role {
  id: string;
  title: string;
  /** Extra qualifier shown next to the company, e.g. scope or ownership. */
  scope?: string;
  company: string;
  when: string;
  duration: string;
  where: string;
  summary: string;
  /** Each outcome pairs a claim with how it was measured. */
  outcomes: { claim: string; measure: string }[];
  chips: Chip[];
}

export const roles: Role[] = [
  {
    id: "mereb",
    title: "Lead Software Engineer",
    scope: "solo backend owner, frontend team lead",
    company: "Mereb Technologies",
    when: "2024 – 2025",
    duration: "17 months",
    where: "Addis Ababa",
    summary:
      "Architected and shipped a production AI-powered ATS end to end. Express.js services " +
      "front the platform, async FastAPI services and Python workers carry candidate " +
      "ingestion, AI processing and scoring, and Typesense sits beside PostgreSQL for search. " +
      "Built the React 18 recruiter console on top, plus the Docker environments, GitHub " +
      "Actions pipelines and AWS ECS deploys underneath.",
    outcomes: [
      { claim: "10× candidate registrations", measure: "daily signups" },
      { claim: "4× faster recruiter selection", measure: "reduced screening time" },
      { claim: "50% less initial interview time", measure: "recruiter feedback" },
      { claim: "80% faster search", measure: "query latency" },
      { claim: "Provisioning wait eliminated", measure: "near-zero wait to start a challenge" },
    ],
    chips: [
      { label: "Express.js", hot: true },
      { label: "TypeScript", hot: true },
      { label: "FastAPI" },
      { label: "LangChain" },
      { label: "OpenAI API" },
      { label: "PostgreSQL" },
      { label: "Redis" },
      { label: "Typesense" },
      { label: "React 18" },
      { label: "TanStack" },
      { label: "AWS ECS/ECR" },
      { label: "Pytest" },
    ],
  },
  {
    id: "real-gaming",
    title: "Backend Engineer",
    company: "Real Gaming",
    when: "2025 – 2026",
    duration: "11 months",
    where: "remote, USA",
    summary:
      "Marketplace, membership, payment and in-game transaction services. Integrated " +
      "Braintree, Stripe and Hyperwallet behind one payment interface, exposed REST and gRPC " +
      "so new services could work with a legacy PHP core, and drove RabbitMQ event flows for " +
      "onboarding, rewards and wagering. Added OpenTelemetry tracing with Prometheus, " +
      "ClickHouse, HyperDX and ELK behind it.",
    outcomes: [
      { claim: "30% more active users", measure: "monthly growth metrics" },
      { claim: "Recurring API outages resolved", measure: "reduced downtime" },
      { claim: "Faster incident detection", measure: "time to detect in ELK" },
      { claim: "Low-latency service calls", measure: "request round-trip time over gRPC" },
    ],
    chips: [
      { label: "gRPC", hot: true },
      { label: "RabbitMQ", hot: true },
      { label: "FastAPI" },
      { label: "Braintree" },
      { label: "Stripe" },
      { label: "Hyperwallet" },
      { label: "OpenTelemetry" },
      { label: "Prometheus" },
      { label: "ClickHouse" },
      { label: "legacy PHP core" },
    ],
  },
  {
    id: "pro-bit",
    title: "Backend Engineer",
    scope: "ERP system modernization",
    company: "PRO-BIT Programska Oprema d.o.o.",
    when: "2025",
    duration: "4 months",
    where: "remote, Slovenia",
    summary:
      "Distributed service layer for an ERP modernization: a centralized service registry, " +
      "TTL-based heartbeats, automatic deregistration of unhealthy instances, and health plus " +
      "metadata endpoints feeding operational dashboards.",
    outcomes: [
      { claim: "Fewer service discovery failures", measure: "production incidents" },
      { claim: "Higher availability", measure: "uptime" },
      { claim: "Real-time health visibility", measure: "status endpoints on dashboards" },
    ],
    chips: [
      { label: "Service registry", hot: true },
      { label: "Health checks" },
      { label: "Load balancing" },
      { label: "Microservices" },
      { label: "Docker" },
      { label: "CI/CD" },
    ],
  },
  {
    id: "sulala",
    title: "Backend Engineer",
    company: "Sulala",
    when: "2023 – 2024",
    duration: "8 months",
    where: "remote, Kuwait",
    summary:
      "RESTful services with Celery and Redis background processing. Reworked PostgreSQL " +
      "schemas, indexes and queries to cut latency, added caching to remove redundant " +
      "database work, and built the automated test suite that gates CI.",
    outcomes: [
      { claim: "8% faster API responses", measure: "latency benchmarks" },
      { claim: "11% faster data retrieval", measure: "query execution time" },
      { claim: "85% test coverage", measure: "CI coverage reports" },
    ],
    chips: [
      { label: "Celery", hot: true },
      { label: "Redis" },
      { label: "PostgreSQL" },
      { label: "FastAPI" },
      { label: "Pytest" },
      { label: "Docker" },
    ],
  },
  {
    id: "siinqee",
    title: "Full-Stack Engineer",
    company: "Siinqee Bank",
    when: "2023 – 2024",
    duration: "8 months",
    where: "Addis Ababa",
    summary:
      "Internal full-stack tools and automation for banking operations: React dashboards over " +
      "backend APIs, messaging bots for operational teams, Ansible and Docker provisioning, " +
      "and third-party integrations for location verification and branch data.",
    outcomes: [
      { claim: "3× faster issue resolution", measure: "response time" },
      { claim: "More consistent infrastructure", measure: "deployment stability" },
      { claim: "Fewer customer complaints", measure: "support tickets" },
    ],
    chips: [
      { label: "Node.js", hot: true },
      { label: "React" },
      { label: "Ansible", hot: true },
      { label: "Python" },
      { label: "Docker" },
      { label: "SQL" },
    ],
  },
  {
    id: "eaglelion",
    title: "Junior Full-Stack Developer",
    company: "EagleLion System Technology",
    when: "2022 – 2023",
    duration: "4 months",
    where: "Addis Ababa",
    summary:
      "Business and financial workflow applications in React and TypeScript, Docker dev and " +
      "deploy environments, GitHub Actions pipelines, and role-based BI dashboards.",
    outcomes: [
      { claim: "More reliable deployments", measure: "release success rate" },
      { claim: "Better reporting accuracy", measure: "stakeholder BI dashboards" },
      { claim: "Stronger API quality", measure: "test coverage in CI" },
    ],
    chips: [
      { label: "TypeScript", hot: true },
      { label: "React" },
      { label: "REST" },
      { label: "GitHub Actions" },
      { label: "Docker" },
    ],
  },
];

/** Headline numbers, pulled out for the measured-outcomes table. */
export interface Outcome {
  metric: string;
  value: string;
  measure: string;
  where: string;
}

export const measuredOutcomes: Outcome[] = [
  { metric: "Candidate registrations", value: "10×", measure: "daily signups", where: "Mereb, ATS platform" },
  { metric: "Recruiter selection speed", value: "4×", measure: "reduced screening time", where: "Mereb, ATS platform" },
  { metric: "Search performance", value: "+80%", measure: "query latency", where: "Mereb, Typesense + PostgreSQL" },
  { metric: "Initial interview time", value: "−50%", measure: "recruiter feedback", where: "Mereb, AI pre-screening" },
  { metric: "Active users", value: "+30%", measure: "monthly growth metrics", where: "Real Gaming, marketplace" },
  { metric: "API response time", value: "−8%", measure: "latency benchmarks", where: "Sulala, schema and index work" },
  { metric: "Data retrieval", value: "−11%", measure: "query execution time", where: "Sulala, query tuning" },
  { metric: "Issue resolution", value: "3×", measure: "response time", where: "Siinqee Bank, internal tooling" },
  { metric: "Backend test coverage", value: "85%", measure: "CI coverage reports", where: "Sulala, Pytest suite" },
];
