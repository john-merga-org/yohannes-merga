import { education, profile } from "@/content/profile";
import { ArrowUpRight, Download, Mail } from "./Icons";

const links = [
  { key: "Email", label: profile.email, href: `mailto:${profile.email}`, icon: "mail" as const },
  { key: "GitHub", label: profile.githubLabel, href: profile.github, icon: "out" as const },
  { key: "LinkedIn", label: profile.linkedinLabel, href: profile.linkedin, icon: "out" as const },
  { key: "CV", label: "yohannes-merga-cv.pdf", href: profile.cvPath, icon: "dl" as const },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line-2">
      <div className="grid gap-9 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_360px] lg:px-14">
        <div>
          <h2 className="text-[26px] leading-[1.15] font-[640] tracking-[-0.03em] sm:text-[30px]">
            Got a backend that needs to stop falling over?
          </h2>
          <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.65] text-ink-2">
            I am {profile.status.toLowerCase()}, working from {profile.location} on{" "}
            {profile.timezone}, and used to overlapping with teams in the US, the Gulf and Europe.
          </p>

          <dl className="mt-6 border-t border-line pt-4">
            <dt className="font-mono text-[9.5px] tracking-[0.14em] text-ink-3 uppercase">
              Education
            </dt>
            {education.map((e) => (
              <dd key={e.institution} className="mt-2 text-[13.5px] leading-[1.5]">
                <span className="font-medium">{e.institution}</span>
                <span className="text-ink-2">, {e.qualification}</span>
                <span className="block font-mono text-[11px] text-ink-3">
                  {e.when}
                  {e.where ? ` · ${e.where}` : ""}
                  {e.note ? ` · ${e.note}` : ""}
                </span>
              </dd>
            ))}
          </dl>
        </div>

        <ul className="h-fit">
          {links.map((l) => (
            <li key={l.key} className="border-t border-line">
              <a
                href={l.href}
                {...(l.icon === "out" ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                {...(l.icon === "dl" ? { download: true } : {})}
                className="group flex items-center gap-3.5 py-3.5 text-[15px] font-medium transition-colors duration-200 hover:text-blue"
              >
                <span className="w-[70px] shrink-0 font-mono text-[10.5px] tracking-[0.12em] text-ink-3 uppercase">
                  {l.key}
                </span>
                <span className="min-w-0 break-all">{l.label}</span>
                {l.icon === "mail" ? (
                  <Mail className="ml-auto size-3.5 shrink-0 text-ink-3 group-hover:text-blue" />
                ) : l.icon === "dl" ? (
                  <Download className="ml-auto size-3.5 shrink-0 text-ink-3 group-hover:text-blue" />
                ) : (
                  <ArrowUpRight className="ml-auto size-3.5 shrink-0 text-ink-3 group-hover:text-blue" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line px-5 py-5 font-mono text-[11px] text-ink-3 sm:px-8 lg:px-14">
        <span>
          {profile.name} · {profile.location}
        </span>
        <span className="ml-auto">
          Sheet {profile.sheet.number} / {profile.sheet.of} · {profile.revision} ·{" "}
          {profile.revisionDate}
        </span>
      </div>
    </footer>
  );
}
