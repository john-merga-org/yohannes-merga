/**
 * Specification table. Ordered by what I lead with, not alphabetically:
 * Node and TypeScript first, Python second, everything else after.
 * Items marked `daily: true` render underlined as the daily drivers.
 */

export interface SpecItem {
  label: string;
  daily?: boolean;
}

export interface SpecRow {
  category: string;
  items: SpecItem[];
  years: string;
  /** Optional qualifier, e.g. how the skill was actually used. */
  note?: string;
}

const d = (label: string): SpecItem => ({ label, daily: true });
const i = (label: string): SpecItem => ({ label });

export const specRows: SpecRow[] = [
  {
    category: "Node & TypeScript",
    items: [d("Node.js"), d("TypeScript"), d("Express.js"), i("NestJS"), i("Prisma"), i("Jest"), i("Vitest")],
    years: "4+",
    note: "default choice for new services",
  },
  {
    category: "Python",
    items: [d("FastAPI"), i("Django / DRF"), i("Celery"), i("SQLAlchemy"), i("Pytest")],
    years: "4+",
    note: "AI pipelines, workers, data-heavy work",
  },
  {
    category: "PHP",
    items: [i("legacy core integration"), i("REST and gRPC facades over PHP")],
    years: "1",
    note: "kept a legacy core working while new services landed",
  },
  {
    category: "API & architecture",
    items: [d("REST"), d("OpenAPI / Swagger"), i("gRPC"), i("microservices"), i("event-driven"), i("service discovery")],
    years: "4+",
  },
  {
    category: "AI & LLM",
    items: [d("LangChain"), i("OpenAI API"), i("embeddings"), i("RAG"), i("document extraction"), i("prompt design")],
    years: "2",
  },
  {
    category: "Data & search",
    items: [d("PostgreSQL"), d("Redis"), i("Typesense"), i("MongoDB"), i("MySQL"), i("ClickHouse"), i("OpenSearch")],
    years: "4+",
  },
  {
    category: "Messaging",
    items: [d("RabbitMQ"), i("Kafka"), i("Celery"), i("background workers"), i("caching")],
    years: "3",
  },
  {
    category: "Cloud & DevOps",
    items: [d("Docker"), d("GitHub Actions"), i("AWS ECS / ECR / EC2 / S3 / CloudFront"), i("Ansible"), i("GCP"), i("Hetzner")],
    years: "4",
  },
  {
    category: "Observability",
    items: [d("OpenTelemetry"), i("Prometheus"), i("HyperDX"), i("ClickHouse"), i("ELK"), i("distributed tracing")],
    years: "2",
  },
  {
    category: "Payments",
    items: [i("Braintree"), i("Stripe"), i("Hyperwallet"), i("vaulted methods"), i("service-to-service payouts")],
    years: "1",
  },
  {
    category: "Frontend",
    items: [d("React 18"), d("Next.js"), i("Zustand"), i("TanStack Query"), i("TanStack Table"), i("Tailwind")],
    years: "4",
  },
  {
    category: "Also shipped",
    items: [i("Go"), i("n8n automation"), i("Solidity"), i("ERC-20 / 721"), i("Hardhat"), i("Polygon")],
    years: "past",
  },
];
