/**
 * Build log. Sourced from the structured interview behind the CV
 * (cv/data/cv_python_go.json). Every number here has a stated baseline;
 * anything that could not be measured is described, not quantified.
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
    id: "real-gaming",
    title: "Software Engineer, Backend",
    scope: "via Mereb Technologies",
    company: "Real Gaming",
    when: "2025 – present",
    duration: "since Jul 2025",
    where: "remote, Las Vegas USA",
    summary:
      "Real-money poker under KYC/AML. I own realgaming-store, the membership and in-game " +
      "purchase service beside the PHP poker core (24k req/day, gRPC to a core doing 4M/day), " +
      "and the payment stack behind it: Braintree primary, Stripe fallback, Hyperwallet " +
      "payouts, Plaid bank transfers. In Go I wrote the tooling around the platform: a " +
      "Terraform provisioning CLI, a MySQL-to-ClickHouse cold-data pipeline, and an AWS " +
      "Encryption SDK wrapper with a HashiCorp Vault master key for KYC documents, PII and " +
      "payment tokens. Replaced Datadog with self-hosted ClickHouse and HyperDX.",
    outcomes: [
      { claim: "0 DB errors in the last 3 months", measure: "15 in 8 months after the pool fix, none since" },
      { claim: "20+ services observed", measure: "up from 1 on Datadog, under 6 h retention" },
      { claim: "+17% daily active users", measure: "150 to 175 in 40 days after the store launch" },
      { claim: "+55% registrations", measure: "9k to 14k in the same 40 days" },
      { claim: "~$100k/month processed", measure: "~1,000 transactions/day across 4 providers" },
    ],
    chips: [
      { label: "Go", hot: true },
      { label: "Terraform", hot: true },
      { label: "TypeScript / Express" },
      { label: "gRPC" },
      { label: "RabbitMQ" },
      { label: "Braintree" },
      { label: "Stripe" },
      { label: "Hyperwallet" },
      { label: "HashiCorp Vault" },
      { label: "ClickHouse · HyperDX" },
      { label: "AWS ECS / Fargate" },
      { label: "MySQL · PostgreSQL" },
    ],
  },
  {
    id: "mereb",
    title: "Lead Software Engineer",
    scope: "led 4 engineers",
    company: "Mereb Technologies",
    when: "2024 – 2025",
    duration: "8 months",
    where: "Addis Ababa",
    summary:
      "Architected an AI-assisted ATS used by 100+ recruiters, 20+ hiring companies and " +
      "5,000+ candidates. FastAPI and Express microservices, Python workers for a GPT-4 CV " +
      "extraction pipeline, Typesense beside PostgreSQL for search, and on-demand isolated " +
      "coding sandboxes on Docker Swarm with prebuilt per-challenge images. Hired, reviewed " +
      "and mentored the team.",
    outcomes: [
      { claim: "Shortlist in 1 week, not 3 to 4", measure: "recruiter time to 4 to 5 interview candidates" },
      { claim: "Pool <200 to 2,000+", measure: "1,000 completed a live challenge in the first 60 days" },
      { claim: "Sandbox spin-up 4 min to 30 s", measure: "~10 concurrent on one 64 GB host" },
      { claim: "Search 350 ms to 50 ms", measure: "PostgreSQL to Typesense, ~5k documents" },
      { claim: "~90% extraction accuracy", measure: "~250 CVs/day, checked against recruiter review" },
    ],
    chips: [
      { label: "Python", hot: true },
      { label: "FastAPI", hot: true },
      { label: "Express" },
      { label: "OpenAI GPT-4" },
      { label: "LangChain" },
      { label: "PostgreSQL" },
      { label: "Redis" },
      { label: "Typesense" },
      { label: "Docker Swarm" },
      { label: "Next.js" },
      { label: "GCP · Hetzner" },
    ],
  },
  {
    id: "pro-bit",
    title: "Backend Developer",
    scope: "contract",
    company: "PRO-BIT programska oprema d.o.o.",
    when: "2024",
    duration: "4 months",
    where: "remote, Slovenia",
    summary:
      "Multi-tenant ERP (accounting, inventory, CRM, finance) built as Kafka-based FastAPI " +
      "microservices. Built the platform service registry: registration and deregistration, " +
      "TTL heartbeats and health status, capability and instance management, and dependency " +
      "validation so a tenant can safely enable a service such as inventory or CRM.",
    outcomes: [
      { claim: "Service registry delivered", measure: "tenant-facing enablement with dependency checks" },
      { claim: "Hired on a system-design interview", measure: "multi-tenant data synchronisation" },
    ],
    chips: [
      { label: "Python", hot: true },
      { label: "FastAPI", hot: true },
      { label: "Kafka" },
      { label: "Microservices" },
      { label: "Docker" },
    ],
  },
  {
    id: "sulala",
    title: "Backend Engineer",
    scope: "via Mereb Technologies",
    company: "Sulala",
    when: "2024",
    duration: "6 months",
    where: "remote, Kuwait",
    summary:
      "Early-stage animal management and marketplace app for the Gulf: listings, buyer and " +
      "seller flows, veterinarian booking and pet groceries. Django/DRF on PostgreSQL and " +
      "Redis, Celery workers for notifications, email, uploads and heavy queries.",
    outcomes: [
      { claim: "85% test coverage", measure: "Pytest, gated in CI" },
      { claim: "450 users, ~1k req/day", measure: "pre-launch scale, stated as is" },
    ],
    chips: [
      { label: "Python", hot: true },
      { label: "Django / DRF", hot: true },
      { label: "Celery" },
      { label: "PostgreSQL" },
      { label: "Redis" },
      { label: "Pytest" },
    ],
  },
  {
    id: "siinqee",
    title: "Full-Stack Engineer",
    company: "Siinqee Bank",
    when: "2023",
    duration: "7 months",
    where: "Addis Ababa",
    summary:
      "Telegram bot and React dashboard for branch technical-issue tracking, used by 500+ " +
      "branch managers. Gave head-office technicians visibility into issues that previously " +
      "went untracked. Ansible and Docker for server configuration and deployments.",
    outcomes: [
      { claim: "500+ branch managers on the bot", measure: "adoption across branches" },
      { claim: "Issues tracked end to end", measure: "previously lost between branch and head office" },
    ],
    chips: [
      { label: "Python", hot: true },
      { label: "Telegram Bot API" },
      { label: "React" },
      { label: "Ansible", hot: true },
      { label: "Docker" },
    ],
  },
  {
    id: "eaglelion",
    title: "Junior Full-Stack Developer",
    company: "EagleLion System Technology",
    when: "2022 – 2023",
    duration: "8 months",
    where: "Addis Ababa",
    summary:
      "React and TypeScript features, REST APIs and role-based BI dashboards for internal " +
      "finance workflows. Docker dev environments and GitHub Actions CI.",
    outcomes: [],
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
  { metric: "DB connection errors", value: "15 → 0", measure: "8 months after the pool fix, none in the last 3", where: "Real Gaming, avatar-purchase path" },
  { metric: "Services observed", value: "1 → 20+", measure: "Datadog replaced by self-hosted ClickHouse + HyperDX", where: "Real Gaming, 9 DBs · 4 game servers · Redis · APIs" },
  { metric: "Daily active users", value: "+17%", measure: "150 to 175 in 40 days after launch", where: "Real Gaming, store" },
  { metric: "Registrations", value: "+55%", measure: "9k to 14k in the same 40 days", where: "Real Gaming, store" },
  { metric: "Payments processed", value: "~$100k / mo", measure: "~1,000 transactions/day, 4 providers", where: "Real Gaming, KYC/AML" },
  { metric: "Recruiter shortlist time", value: "3–4 wk → 1 wk", measure: "time to 4 to 5 interview candidates", where: "Mereb, ATS" },
  { metric: "Candidate pool", value: "<200 → 2,000+", measure: "1,000 completed a live challenge in 60 days", where: "Mereb, ATS" },
  { metric: "Sandbox spin-up", value: "4 min → 30 s", measure: "Docker Swarm, prebuilt per-challenge images", where: "Mereb, coding challenges" },
  { metric: "Search latency", value: "350 → 50 ms", measure: "PostgreSQL to Typesense, ~5k documents", where: "Mereb, candidate search" },
  { metric: "CV extraction accuracy", value: "~90%", measure: "~250 CVs/day vs recruiter review", where: "Mereb, GPT-4 pipeline" },
  { metric: "Backend test coverage", value: "85%", measure: "Pytest, CI reports", where: "Sulala" },
];
