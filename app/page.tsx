import { ArchDiagram } from "@/components/ArchDiagram";
import { BuildLog } from "@/components/BuildLog";
import { Hero } from "@/components/Hero";
import { OutcomeTable } from "@/components/OutcomeTable";
import { SectionHead } from "@/components/SectionHead";
import { SiteFooter } from "@/components/SiteFooter";
import { SpecTable } from "@/components/SpecTable";
import { TitleBlock } from "@/components/TitleBlock";
import { atsDiagram, paymentsDiagram } from "@/content/diagrams";
import { profile } from "@/content/profile";

/**
 * One static page. Nothing here needs client-side JavaScript, so none ships.
 */
export default function Page() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    url: profile.github,
    sameAs: [profile.github, profile.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
    knowsAbout: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "NestJS",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "gRPC",
      "AWS",
      "OpenTelemetry",
      "distributed systems",
    ],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Addis Ababa University" },
  };

  return (
    <>
      <div className="sheet mx-auto max-w-[1160px] border-line bg-white/60 lg:border-x">
        <TitleBlock />
        <main id="main">
          <Hero />

          <section aria-labelledby="fig-ats">
            <SectionHead
              id="fig-ats"
              figure={atsDiagram.figure}
              title={atsDiagram.title}
              caption={atsDiagram.context}
            />
            <ArchDiagram diagram={atsDiagram} />
          </section>

          <section aria-labelledby="fig-payments">
            <SectionHead
              id="fig-payments"
              figure={paymentsDiagram.figure}
              title={paymentsDiagram.title}
              caption={paymentsDiagram.context}
            />
            <ArchDiagram diagram={paymentsDiagram} />
          </section>

          <section aria-labelledby="tab-outcomes">
            <SectionHead
              id="tab-outcomes"
              figure="TAB. 1"
              title="Measured outcomes"
              caption="every number, and what it was measured against"
            />
            <OutcomeTable />
          </section>

          <section aria-labelledby="fig-buildlog">
            <SectionHead
              id="fig-buildlog"
              figure="FIG. 3"
              title="Build log"
              caption="reverse chronological · 6 entries"
            />
            <BuildLog />
          </section>

          <section aria-labelledby="tab-spec">
            <SectionHead
              id="tab-spec"
              figure="TAB. 2"
              title="Specification"
              caption="underlined = daily driver"
            />
            <SpecTable />
          </section>
        </main>
        <SiteFooter />
      </div>

      <script
        type="application/ld+json"
        // Static, build-time constant. No user input reaches this string.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  );
}
