/**
 * Specification table. Ordered by what I lead with, not alphabetically:
 * Python first, Go second, TypeScript third, everything else after.
 * Items marked `daily: true` render underlined as the daily drivers.
 * Every item here was used in production; nothing is listed from study alone.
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
    category: "Python",
    items: [d("FastAPI"), d("Pytest"), i("Django / DRF"), i("Celery"), i("Kafka consumers"), i("async workers")],
    years: "4",
    note: "services, workers, AI pipelines",
  },
  {
    category: "Go",
    items: [d("CLI tooling"), i("Terraform wrapper"), i("MySQL → ClickHouse pipeline"), i("AWS Encryption SDK"), i("Vault client")],
    years: "1",
    note: "production tooling at Real Gaming",
  },
  {
    category: "TypeScript & Node",
    items: [d("Express.js"), d("TypeScript"), i("Next.js"), i("Vitest")],
    years: "4",
    note: "product services and the UIs on top",
  },
  {
    category: "API & architecture",
    items: [d("REST"), d("OpenAPI"), i("gRPC"), i("microservices"), i("event-driven"), i("multi-tenant")],
    years: "4",
  },
  {
    category: "Data & search",
    items: [d("PostgreSQL"), d("Redis"), i("MySQL"), i("ClickHouse"), i("Typesense")],
    years: "4",
  },
  {
    category: "Messaging",
    items: [d("RabbitMQ"), i("Kafka"), i("Celery"), i("idempotent consumers")],
    years: "3",
  },
  {
    category: "Cloud & infra",
    items: [d("AWS ECS / Fargate"), d("Terraform"), i("ECR · S3 · CloudFront · KMS"), i("Ansible"), i("Docker Swarm"), i("GCP"), i("Hetzner")],
    years: "4",
  },
  {
    category: "Security",
    items: [d("HashiCorp Vault"), i("credential rotation"), i("envelope encryption"), i("KYC / AML workflows")],
    years: "1",
  },
  {
    category: "Observability",
    items: [d("ClickHouse + HyperDX"), i("Slack alerting"), i("structured logging"), i("dashboards")],
    years: "1",
    note: "self-hosted, replaced Datadog",
  },
  {
    category: "Payments",
    items: [d("Braintree"), i("Stripe"), i("Hyperwallet"), i("Plaid"), i("idempotency"), i("reconciliation"), i("chargebacks")],
    years: "1",
  },
  {
    category: "AI & LLM",
    items: [d("OpenAI API"), i("LangChain"), i("structured extraction"), i("retry + review queues")],
    years: "1",
  },
  {
    category: "Frontend",
    items: [d("React"), i("Next.js"), i("TanStack Query / Table"), i("Zustand"), i("Tailwind")],
    years: "4",
  },
];
