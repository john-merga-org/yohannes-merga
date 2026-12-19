/**
 * Architecture drawings, expressed as data so the renderer stays dumb and the
 * content stays editable. Coordinates are in the diagram's own viewBox space.
 *
 * NOTE ON RUNTIME TAGS: each box can carry a runtime badge (node / py / php / go).
 * These reflect what was stated in the structured interview behind the CV.
 * Boxes whose runtime was not stated carry no badge.
 */

export type Runtime = "node" | "py" | "php" | "go";

export interface DiagramZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export interface DiagramBox {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  runtime?: Runtime;
  /** The box the drawing is really about: hatched fill, blue stroke. */
  emphasis?: boolean;
  /** Supporting infrastructure: paper fill, light stroke, no bold title. */
  muted?: boolean;
}

export interface DiagramFlow {
  d: string;
  /** async flows are dashed, sync flows are solid. */
  kind: "sync" | "async";
  /** Requests entering the system are drawn in blue. */
  accent?: boolean;
}

export interface DiagramNote {
  /** Where the leader line touches the drawing. */
  fromX: number;
  fromY: number;
  /** Where the text starts. */
  textX: number;
  textY: number;
  index: number;
  lines: string[];
}

export interface Diagram {
  id: string;
  figure: string;
  title: string;
  context: string;
  /** Longer description used for the caption and the SVG accessible name. */
  caption: string;
  width: number;
  height: number;
  zones: DiagramZone[];
  boxes: DiagramBox[];
  flows: DiagramFlow[];
  notes: DiagramNote[];
  legend: { x: number; y: number };
}

/* -------------------------------------------------------------------------
   FIG. 1 · Mereb, AI-powered ATS
   Express.js fronts the platform; FastAPI services and Python workers do
   candidate ingestion, AI processing and scoring. Sandboxes run on Docker Swarm.
------------------------------------------------------------------------- */
export const atsDiagram: Diagram = {
  id: "fig-ats",
  figure: "FIG. 1",
  title: "AI-powered ATS, service arrangement",
  context: "Mereb Technologies · Nov 2024 – Jun 2025",
  caption:
    "Request path solid, background pipeline dashed. Express fronts the platform, " +
    "FastAPI services and Python workers carry ingestion and the GPT-4 pipeline, and " +
    "Redis brokers every async hop.",
  width: 1030,
  height: 440,
  zones: [
    { x: 18, y: 30, w: 176, h: 364, label: "CLIENT / EDGE" },
    { x: 238, y: 30, w: 330, h: 364, label: "SERVICES · AWS ECS" },
    { x: 612, y: 30, w: 196, h: 364, label: "STATE" },
  ],
  boxes: [
    // client
    { x: 30, y: 58, w: 156, h: 52, title: "Recruiter console", lines: ["React 18 · TanStack"] },
    { x: 30, y: 128, w: 156, h: 52, title: "Candidate portal", lines: ["Next.js · Zustand"] },
    { x: 30, y: 198, w: 156, h: 44, title: "CloudFront + S3", lines: ["static assets"], muted: true },

    // services
    {
      x: 262,
      y: 52,
      w: 282,
      h: 62,
      title: "API gateway / BFF",
      lines: ["Express.js · auth · rate limit · OpenAPI 3"],
      runtime: "node",
      emphasis: true,
    },
    {
      x: 262,
      y: 130,
      w: 134,
      h: 60,
      title: "candidates",
      lines: ["ingestion · profile", "async SQLAlchemy"],
      runtime: "py",
    },
    {
      x: 410,
      y: 130,
      w: 134,
      h: 60,
      title: "recruiting",
      lines: ["jobs · pipelines", "scoring rules"],
      runtime: "py",
    },
    {
      x: 262,
      y: 206,
      w: 282,
      h: 60,
      title: "AI pipeline workers",
      lines: ["GPT-4 · parse, summarize, extract · ~250/day", "structured rows → Postgres · retry + review"],
      runtime: "py",
    },
    {
      x: 262,
      y: 282,
      w: 282,
      h: 52,
      title: "sandbox scheduler",
      lines: ["Docker Swarm · prebuilt image per challenge"],
    },
    {
      x: 262,
      y: 350,
      w: 282,
      h: 30,
      title: "Redis · broker · cache · locks · idempotency",
      muted: true,
    },

    // state
    {
      x: 632,
      y: 58,
      w: 156,
      h: 64,
      title: "PostgreSQL",
      lines: ["normalized core", "indexes · migrations"],
    },
    {
      x: 632,
      y: 140,
      w: 156,
      h: 64,
      title: "Typesense",
      lines: ["candidate + job search", "resync from Postgres"],
    },
    { x: 632, y: 222, w: 156, h: 50, title: "S3 · raw CVs", lines: ["presigned upload"], muted: true },
    {
      x: 632,
      y: 290,
      w: 156,
      h: 90,
      title: "Sandbox host",
      lines: ["~10 isolated IDEs", "64 GB · role-based access", "cheating detection"],
      muted: true,
    },
  ],
  flows: [
    { d: "M186 84 H262", kind: "sync", accent: true },
    { d: "M190 154 H236 V98 H262", kind: "sync", accent: true },
    { d: "M330 114 V130", kind: "sync" },
    { d: "M476 114 V130", kind: "sync" },
    { d: "M403 190 V206", kind: "async" },
    { d: "M544 160 H632 V95", kind: "sync" },
    { d: "M544 236 H600 V172 H632", kind: "sync" },
    { d: "M544 252 H632", kind: "async" },
    { d: "M544 308 H632", kind: "async" },
    { d: "M403 334 V350", kind: "async" },
  ],
  notes: [
    {
      fromX: 790,
      fromY: 90,
      textX: 888,
      textY: 86,
      index: 1,
      lines: ["query patterns and", "indexes tuned for load"],
    },
    {
      fromX: 790,
      fromY: 172,
      textX: 888,
      textY: 168,
      index: 2,
      lines: ["search kept beside", "Postgres, not inside it"],
    },
    {
      fromX: 790,
      fromY: 320,
      textX: 888,
      textY: 316,
      index: 3,
      lines: ["spin-up cut from", "4 min to 30 s"],
    },
  ],
  legend: { x: 888, y: 356 },
};

/* -------------------------------------------------------------------------
   FIG. 2 · Real Gaming, store, payments and Go tooling around the poker core
   Store API is Node/TypeScript. Poker core is PHP, reached over gRPC.
   The three tooling boxes are Go. All stated in the interview behind the CV.
------------------------------------------------------------------------- */
export const paymentsDiagram: Diagram = {
  id: "fig-payments",
  figure: "FIG. 2",
  title: "TypeScript store, payments and auth around a poker core",
  context: "Real Gaming · Jul 2025 – present",
  caption:
    "The Express store never writes to the poker core directly: gRPC holds the contract. " +
    "Automatic top-up billing charges through Braintree, with Stripe as fallback. Every service takes its secrets and " +
    "its service-to-service API key from Vault; Go tooling provisions the environment and " +
    "encrypts KYC and payment data with Vault keys.",
  width: 1030,
  height: 452,
  zones: [
    { x: 18, y: 30, w: 168, h: 376, label: "CLIENTS" },
    { x: 230, y: 30, w: 366, h: 196, label: "STORE · SERVICE LAYER" },
    { x: 230, y: 250, w: 366, h: 156, label: "TOOLING · GO" },
    { x: 640, y: 30, w: 196, h: 376, label: "CORE / EXTERNAL" },
  ],
  boxes: [
    { x: 38, y: 58, w: 128, h: 48, title: "Game client", lines: ["poker · in-game buys"] },
    { x: 38, y: 122, w: 128, h: 48, title: "Web store", lines: ["Next.js"] },
    { x: 38, y: 186, w: 128, h: 44, title: "Admin tools", lines: ["RBAC · roles · ops"], muted: true },

    {
      x: 254,
      y: 52,
      w: 318,
      h: 62,
      title: "realgaming-store API",
      lines: ["Express · TS · JWT + sessions · 24k req/day"],
      runtime: "node",
      emphasis: true,
    },
    {
      x: 254,
      y: 130,
      w: 152,
      h: 56,
      title: "billing",
      lines: ["cron → gRPC · scoring", "cooldowns · caps"],
      runtime: "node",
    },
    {
      x: 420,
      y: 130,
      w: 152,
      h: 56,
      title: "payments",
      lines: ["idempotent · webhooks", "reconcile · refunds"],
      runtime: "node",
    },
    { x: 254, y: 196, w: 318, h: 24, title: "RabbitMQ · Redis · events, cache", muted: true },

    {
      x: 254,
      y: 268,
      w: 152,
      h: 58,
      title: "provisioner",
      lines: ["Terraform wrapper", "whole env up / down"],
      runtime: "go",
    },
    {
      x: 420,
      y: 268,
      w: 152,
      h: 58,
      title: "cold pipeline",
      lines: ["MySQL → ClickHouse", "reporting · WIP"],
      runtime: "go",
    },
    {
      x: 254,
      y: 340,
      w: 318,
      h: 56,
      title: "encryption wrapper",
      lines: ["AWS Encryption SDK + Vault master key · open source", "KYC docs · PII · payment tokens"],
      runtime: "go",
    },

    {
      x: 660,
      y: 58,
      w: 156,
      h: 62,
      title: "poker core",
      lines: ["gRPC · 4M req/day", "reached via contract only"],
      runtime: "php",
    },
    { x: 660, y: 134, w: 156, h: 26, title: "Braintree · deposits", muted: true },
    { x: 660, y: 166, w: 156, h: 26, title: "Stripe · fallback", muted: true },
    { x: 660, y: 198, w: 156, h: 26, title: "Hyperwallet · payouts", muted: true },
    { x: 660, y: 230, w: 156, h: 26, title: "Plaid · bank transfers", muted: true },
    {
      x: 660,
      y: 270,
      w: 156,
      h: 48,
      title: "MySQL · PostgreSQL",
      lines: ["pooled · 4 s query cap"],
    },
    {
      x: 660,
      y: 332,
      w: 156,
      h: 66,
      title: "Vault · ClickHouse",
      lines: ["secrets · service keys", "HyperDX · Slack alerts"],
      muted: true,
    },
  ],
  flows: [
    { d: "M166 82 H254", kind: "sync", accent: true },
    { d: "M166 146 H230 V96 H254", kind: "sync", accent: true },
    { d: "M166 208 H218 V108 H254", kind: "sync", accent: true },
    { d: "M330 114 V130", kind: "sync" },
    { d: "M496 114 V130", kind: "sync" },
    { d: "M572 89 H660", kind: "sync" },
    { d: "M406 158 H420", kind: "sync" },
    { d: "M572 158 H620 V147 H660", kind: "sync" },
    { d: "M620 158 V179 H660", kind: "sync" },
    { d: "M620 179 V211 H660", kind: "sync" },
    { d: "M620 211 V243 H660", kind: "sync" },
    { d: "M413 186 V196", kind: "async" },
    { d: "M572 297 H660", kind: "async" },
    { d: "M572 368 H660", kind: "async" },
  ],
  notes: [
    {
      fromX: 818,
      fromY: 89,
      textX: 878,
      textY: 85,
      index: 1,
      lines: ["billing caps vaulted", "methods per attempt"],
    },
    {
      fromX: 818,
      fromY: 294,
      textX: 878,
      textY: 290,
      index: 2,
      lines: ["pool exhaustion fixed:", "0 errors, last 3 months"],
    },
    {
      fromX: 818,
      fromY: 365,
      textX: 878,
      textY: 361,
      index: 3,
      lines: ["Datadog replaced:", "1 → 20+ services"],
    },
  ],
  legend: { x: 878, y: 392 },
};

export const diagrams: Diagram[] = [atsDiagram, paymentsDiagram];
