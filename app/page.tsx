import { ArchDiagram } from "@/components/ArchDiagram";
import { BuildLog } from "@/components/BuildLog";
import { Hero } from "@/components/Hero";
import { OutcomeTable } from "@/components/OutcomeTable";
import { SectionHead } from "@/components/SectionHead";
import { SiteFooter } from "@/components/SiteFooter";
import { SpecTable } from "@/components/SpecTable";
import { TitleBlock } from "@/components/TitleBlock";
import { atsDiagram, paymentsDiagram } from "@/content/diagrams";
import { knowsAbout, profile, summary } from "@/content/profile";

/**
 * One static page. Nothing here needs client-side JavaScript, so none ships.
 */
export default function Page() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yohannes-merga.vercel.app";
  const personId = `${siteUrl}/#person`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.alternateNames,
        givenName: "Yohannes",
        familyName: "Merga",
        jobTitle: profile.role,
        description: summary,
        email: `mailto:${profile.email}`,
        url: siteUrl,
        image: `${siteUrl}/opengraph-image`,
        sameAs: [profile.github, profile.linkedin],
        address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
        knowsAbout: knowsAbout,
        knowsLanguage: ["en", "am"],
        alumniOf: { "@type": "CollegeOrUniversity", name: "Addis Ababa University" },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.name} · portfolio`,
        author: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${profile.name} · ${profile.role}`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
        dateModified: new Date().toISOString().slice(0, 10),
      },
    ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
