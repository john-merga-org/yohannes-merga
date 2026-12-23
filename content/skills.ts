/**
 * Specification table. Ordered by what I lead with, not alphabetically:
 * TypeScript and Node first, front end second, auth third, everything else after.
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
    category: "TypeScript & Node",
    items: [d("TypeScript"), d("Node.js"), d("Express.js"), i("NestJS · one project"), i("OpenAPI"), i("Vitest")],
    years: "4+",
    note: "default for product services",
  },
  {
    category: "Frontend",
    items: [d("Next.js"), d("React"), i("TanStack Query / Table"), i("Zustand"), i("Tailwind"), i("Angular · personal projects")],
    years: "4",
    note: "Next.js is my first choice",
  },
  {
    category: "Auth & security",
    items: [d("JWT"), d("session auth"), d("RBAC with permission groups"), i("service-to-service API keys"), i("HashiCorp Vault"), i("envelope encryption")],
    years: "1+",
    note: "designed and self-hosted at Real Gaming",
  },
  {
    category: "API & architecture",
    items: [d("REST"), d("microservices"), i("gRPC"), i("event-driven"), i("multi-tenant"), i("service registry")],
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
    category: "CI/CD & cloud",
    items: [d("GitHub Actions"), d("Docker"), d("AWS ECS / Fargate"), d("Terraform"), i("VPC networking"), i("EC2 · ECR · S3 · CloudFront · KMS"), i("Envoy"), i("Ansible"), i("Docker Swarm"), i("GCP"), i("Hetzner")],
    years: "4",
    note: "pipelines on nearly every project",
  },
  {
    category: "Testing",
    items: [d("Vitest"), i("Pytest"), i("coverage gates in CI")],
    years: "4",
  },
  {
    category: "Observability",
    items: [d("ClickHouse + HyperDX"), i("Slack alerting"), i("structured logging"), i("dashboards")],
    years: "1",
    note: "self-hosted, replaced Datadog",
  },
  {
    category: "Payments",
    items: [d("Braintree"), i("Stripe"), i("Hyperwallet"), i("Plaid"), i("automatic top-up billing"), i("webhooks")],
    years: "1",
  },
  {
    category: "Python",
    items: [i("FastAPI"), i("Django / DRF"), i("Celery"), i("Kafka consumers")],
    years: "4",
    note: "services, workers, AI pipelines",
  },
  {
    category: "Go",
    items: [i("Envoy xDS control plane"), i("CLI tooling"), i("Terraform wrapper"), i("AWS Encryption SDK wrapper"), i("Vault client")],
    years: "1",
    note: "production tooling at Real Gaming",
  },
  {
    category: "AI & automation",
    items: [i("OpenAI API"), i("LangChain"), i("Vapi voice interviews"), i("structured extraction"), i("n8n")],
    years: "1",
  },
];
