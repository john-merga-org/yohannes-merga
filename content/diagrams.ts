/**
 * Architecture drawings, expressed as data so the renderer stays dumb and the
 * content stays editable. Coordinates are in the diagram's own viewBox space.
 *
 * NOTE ON RUNTIME TAGS: each box can carry a runtime badge (node / py / php).
 * These reflect what the CVs state. Where a CV describes a system without
 * naming the runtime for a specific service, the badge is my best reading of
 * it and is marked `assumed` below in a comment. Flip a single field to correct.
 */

export type Runtime = "node" | "py" | "php";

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
   candidate ingestion, AI processing and scoring. Both are named in the CV.
   `sandbox scheduler` runtime is assumed to be Node.
------------------------------------------------------------------------- */
export const atsDiagram: Diagram = {
  id: "fig-ats",
  figure: "FIG. 1",
  title: "AI-powered ATS, service arrangement",
  context: "Mereb Technologies · 2024 – 2025",
  caption:
    "Request path solid, background pipeline dashed. Express fronts the platform, " +
    "Python workers carry the AI pipeline, and Redis brokers every async hop.",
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
      lines: ["LangChain → OpenAI · parse, summarize, extract", "structured output → embeddings → score"],
      runtime: "py",
    },
    {
      x: 262,
      y: 282,
      w: 282,
      h: 52,
      title: "sandbox scheduler",
      lines: ["pre-provisions isolated IDE environments"],
      runtime: "node",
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
      title: "Observability",
      lines: ["OpenTelemetry spans", "Prometheus metrics", "structured JSON logs"],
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
      lines: ["every span carries", "candidate_id + trace_id"],
    },
  ],
  legend: { x: 888, y: 356 },
};

/* -------------------------------------------------------------------------
   FIG. 2 · Real Gaming, payments and observability over a legacy core
   The CV names Python/FastAPI services, gRPC, RabbitMQ and a legacy PHP core.
------------------------------------------------------------------------- */
export const paymentsDiagram: Diagram = {
  id: "fig-payments",
  figure: "FIG. 2",
  title: "Payments and observability over a legacy core",
  context: "Real Gaming · 2025 – 2026",
  caption:
    "New services never write to the legacy core directly. REST and gRPC facades hold the " +
    "contract, RabbitMQ carries every side effect, and one provider interface hides three PSPs.",
  width: 1030,
  height: 452,
  zones: [
    { x: 18, y: 30, w: 168, h: 376, label: "CLIENTS" },
    { x: 230, y: 30, w: 366, h: 376, label: "SERVICE LAYER" },
    { x: 640, y: 30, w: 196, h: 376, label: "EXTERNAL / LEGACY" },
  ],
  boxes: [
    { x: 38, y: 58, w: 128, h: 48, title: "Game client", lines: ["in-game purchases"] },
    { x: 38, y: 122, w: 128, h: 48, title: "Web app", lines: ["marketplace"] },
    { x: 38, y: 186, w: 128, h: 44, title: "Admin tools", lines: ["ops and support"], muted: true },

    {
      x: 254,
      y: 52,
      w: 318,
      h: 62,
      title: "REST + gRPC facade",
      lines: ["versioned contracts · one shape per consumer"],
      runtime: "py",
      emphasis: true,
    },
    { x: 254, y: 130, w: 152, h: 56, title: "marketplace", lines: ["listings · orders"], runtime: "py" },
    { x: 420, y: 130, w: 152, h: 56, title: "membership", lines: ["tiers · rewards"], runtime: "py" },
    { x: 254, y: 202, w: 152, h: 56, title: "wagering", lines: ["in-game transactions"], runtime: "py" },
    {
      x: 420,
      y: 202,
      w: 152,
      h: 56,
      title: "payments",
      lines: ["one provider interface"],
      runtime: "py",
    },
    {
      x: 254,
      y: 274,
      w: 318,
      h: 30,
      title: "RabbitMQ · topic exchange · durable queues",
      muted: true,
    },
    {
      x: 254,
      y: 320,
      w: 318,
      h: 62,
      title: "event consumers",
      lines: ["onboarding · rewards · wagering payouts", "retries with backoff"],
      runtime: "py",
    },

    {
      x: 660,
      y: 58,
      w: 156,
      h: 62,
      title: "legacy core",
      lines: ["existing product surface", "reached via facade only"],
      runtime: "php",
    },
    { x: 660, y: 136, w: 156, h: 32, title: "Braintree", muted: true },
    { x: 660, y: 178, w: 156, h: 32, title: "Stripe", muted: true },
    { x: 660, y: 220, w: 156, h: 32, title: "Hyperwallet", muted: true },
    {
      x: 660,
      y: 264,
      w: 156,
      h: 48,
      title: "PostgreSQL",
      lines: ["pooled, tuned access"],
    },
    {
      x: 660,
      y: 324,
      w: 156,
      h: 74,
      title: "Observability",
      lines: ["OTel → Prometheus", "ClickHouse · HyperDX", "ELK logs"],
      muted: true,
    },
  ],
  flows: [
    { d: "M166 82 H254", kind: "sync", accent: true },
    { d: "M166 146 H230 V96 H254", kind: "sync", accent: true },
    { d: "M166 208 H218 V108 H254", kind: "sync", accent: true },
    { d: "M330 114 V130", kind: "sync" },
    { d: "M496 114 V130", kind: "sync" },
    { d: "M330 186 V202", kind: "sync" },
    { d: "M496 186 V202", kind: "sync" },
    { d: "M572 89 H660", kind: "sync" },
    { d: "M572 230 H620 V152 H660", kind: "sync" },
    { d: "M572 230 H620 V194 H660", kind: "sync" },
    { d: "M572 230 H620 V236 H660", kind: "sync" },
    { d: "M413 258 V274", kind: "async" },
    { d: "M413 304 V320", kind: "async" },
    { d: "M572 352 H660", kind: "async" },
  ],
  notes: [
    {
      fromX: 818,
      fromY: 89,
      textX: 878,
      textY: 85,
      index: 1,
      lines: ["gRPC keeps latency", "low across the boundary"],
    },
    {
      fromX: 818,
      fromY: 288,
      textX: 878,
      textY: 284,
      index: 2,
      lines: ["pool exhaustion", "traced, pooling retuned"],
    },
    {
      fromX: 818,
      fromY: 360,
      textX: 878,
      textY: 356,
      index: 3,
      lines: ["payout events are", "idempotent on retry"],
    },
  ],
  legend: { x: 878, y: 392 },
};

export const diagrams: Diagram[] = [atsDiagram, paymentsDiagram];
