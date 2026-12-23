/**
 * Build log. Sourced from the experience record behind the CV
 * (data/experience.json in the sibling cv folder). Every number here has a stated baseline;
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
    title: "Software Engineer",
    scope: "via Mereb Technologies",
    company: "Real Gaming",
    when: "2025 – present",
    duration: "since Jul 2025",
    where: "remote, Las Vegas USA",
    summary:
      "US online gaming platform. I own realgaming-store, the TypeScript and Express " +
      "service for memberships and in-game purchases beside the PHP poker core (24k req/day, " +
      "gRPC to a core doing 4M/day). I built automatic balance top-up end to end: when a " +
      "player's balance drops below their threshold, a scheduled job charges the saved card " +
      "and falls back to a second gateway. I integrated Plaid bank transfers and Hyperwallet " +
      "payouts from scratch and reworked the existing Braintree integration with proper " +
      "webhook handling. I designed the auth: JWT " +
      "where services scale out, sessions for sensitive flows, and role-based access control " +
      "with permission groups for the admin dashboard that auditors and marketing use. I " +
      "self-hosted HashiCorp Vault on AWS as the company-wide home for secrets and " +
      "credentials, so every service loads its config and its service-to-service API key " +
      "through its own Vault role. In Go I built an xDS control plane for the Envoy proxies " +
      "that balance the game servers, so a release shifts traffic to the new version or rolls " +
      "back without an Envoy restart. I also own the AWS infrastructure as code: a Go CLI over " +
      "Terraform stands up the whole environment (VPC, ECS, ECR, EC2) in any region, which the " +
      "team uses for production-like feature environments.",
    outcomes: [
      { claim: "0 DB errors in the last 3 months", measure: "15 in 8 months after the pool fix, none since" },
      { claim: "Whole environment in any region", measure: "one command, Go CLI over Terraform" },
      { claim: "Deploys without Envoy restarts", measure: "live route updates and rollback through xDS" },
      { claim: "20+ services observed", measure: "up from 1 on Datadog, under 6 h retention" },
      { claim: "+17% daily active users", measure: "150 to 175 in 40 days after the store launch" },
      { claim: "+55% registrations", measure: "9k to 14k in the same 40 days" },
      { claim: "$100k+ from automatic top-up", measure: "recurring billing, 6 months in production" },
      { claim: "7,000+ transactions a month", measure: "$200k+/month in Braintree deposits" },
    ],
    chips: [
      { label: "TypeScript", hot: true },
      { label: "Express", hot: true },
      { label: "JWT · sessions · RBAC" },
      { label: "gRPC" },
      { label: "RabbitMQ" },
      { label: "Braintree" },
      { label: "Stripe" },
      { label: "Hyperwallet" },
      { label: "HashiCorp Vault" },
      { label: "ClickHouse · HyperDX" },
      { label: "AWS ECS / Fargate" },
      { label: "GitHub Actions" },
      { label: "Envoy xDS" },
      { label: "Go · Terraform" },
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
      "Architected an AI-assisted ATS used by two companies in Ethiopia, with 5,000+ CVs " +
      "parsed and 5,000+ candidates assessed: an Express gateway in TypeScript in front of FastAPI services, " +
      "Typesense beside PostgreSQL for search. I built the Next.js candidate side myself: " +
      "live coding challenges in a browser VS Code embedded in the platform, on isolated " +
      "Docker Swarm sandboxes. Automated first-round interviews with Vapi voice AI, " +
      "scheduling and notifications included, and the scoring behind them: test suites " +
      "first, then an LLM review, shown to recruiters in dashboards I also built. Hired, " +
      "reviewed and mentored the team.",
    outcomes: [
      { claim: "Shortlist in 1 week, not 3 to 4", measure: "recruiter time to 4 to 5 interview candidates" },
      { claim: "5,000+ candidates assessed", measure: "took a live coding challenge on the platform" },
      { claim: "Sandbox spin-up 4 min to 30 s", measure: "~10 concurrent on one 64 GB host" },
      { claim: "Search 350 ms to 50 ms", measure: "PostgreSQL to Typesense, ~5k documents" },
      { claim: "~90% extraction accuracy", measure: "~250 CVs/day, checked against recruiter review" },
    ],
    chips: [
      { label: "Next.js", hot: true },
      { label: "Express / TypeScript", hot: true },
      { label: "FastAPI" },
      { label: "Vapi voice AI" },
      { label: "OpenAI GPT-4" },
      { label: "LangChain" },
      { label: "PostgreSQL" },
      { label: "Redis" },
      { label: "Typesense" },
      { label: "Docker Swarm" },
      { label: "GitHub Actions" },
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
      { claim: "85% test coverage", measure: "Pytest, gated in GitHub Actions CI" },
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
      { label: "React", hot: true },
      { label: "Telegram Bot API" },
      { label: "Python" },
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
  {
    id: "upwork",
    title: "Backend Developer",
    scope: "freelance",
    company: "Upwork",
    when: "2022",
    duration: "5 months",
    where: "remote",
    summary:
      "Node.js and Express backend services for freelance clients, with Redis caching and " +
      "Docker environments.",
    outcomes: [],
    chips: [
      { label: "Node.js", hot: true },
      { label: "Express" },
      { label: "Redis" },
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
  { metric: "Automatic top-up revenue", value: "$100k+", measure: "recurring billing, first 6 months in production", where: "Real Gaming, store" },
  { metric: "Recruiter shortlist time", value: "3–4 wk → 1 wk", measure: "time to 4 to 5 interview candidates", where: "Mereb, ATS" },
  { metric: "Candidates assessed", value: "5,000+", measure: "took a live coding challenge; 5,000+ CVs parsed", where: "Mereb, ATS" },
  { metric: "Sandbox spin-up", value: "4 min → 30 s", measure: "Docker Swarm, prebuilt per-challenge images", where: "Mereb, coding challenges" },
  { metric: "Search latency", value: "350 → 50 ms", measure: "PostgreSQL to Typesense, ~5k documents", where: "Mereb, candidate search" },
  { metric: "CV extraction accuracy", value: "~90%", measure: "~250 CVs/day vs recruiter review", where: "Mereb, GPT-4 pipeline" },
  { metric: "Backend test coverage", value: "85%", measure: "Pytest, CI reports", where: "Sulala" },
];
