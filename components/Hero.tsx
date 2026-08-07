import { facts, lede, profile, summary } from "@/content/profile";
import { ArrowRight, Download } from "./Icons";

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="grid gap-9 border-b border-line px-5 py-10 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:gap-13 lg:px-14 lg:py-12"
    >
      <div>
        <p className="text-[20px] leading-[1.45] tracking-[-0.021em] sm:text-[23px]">
          {lede.before}
          <mark className="bg-[linear-gradient(180deg,transparent_62%,var(--color-highlight)_62%)] font-[620] text-ink">
            {lede.markOne}
          </mark>
          {lede.middle}
          <mark className="bg-[linear-gradient(180deg,transparent_62%,var(--color-highlight)_62%)] text-ink">
            {lede.markTwo}
          </mark>
          {lede.after}
        </p>

        <p className="mt-4.5 max-w-[52ch] text-[14.5px] leading-[1.65] text-ink-2 sm:text-[15px]">
          {summary}
        </p>

        <div className="no-print mt-6 flex flex-wrap gap-2.5">
          <a
            href="#fig-ats"
            className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono text-[12.5px] tracking-[0.02em] text-paper transition-colors duration-200 hover:bg-ink-2"
          >
            <ArrowRight className="size-3.5" />
            View the drawings
          </a>
          <a
            href={profile.cvPath}
            download
            className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-mono text-[12.5px] tracking-[0.02em] text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
          >
            <Download className="size-3.5" />
            Download CV (PDF)
          </a>
        </div>
      </div>

      <dl className="h-fit border border-line bg-paper-2">
        {facts.map((f, idx) => (
          <div
            key={f.key}
            className={`px-4 py-2.5 sm:flex sm:items-baseline sm:gap-x-3 ${
              idx === facts.length - 1 ? "" : "border-b border-dashed border-line"
            }`}
          >
            <dt className="font-mono text-[11px] tracking-[0.06em] text-ink-3 uppercase sm:w-[104px] sm:shrink-0">
              {f.key}
            </dt>
            <dd className="tnum mt-0.5 font-mono text-[13.5px] text-ink sm:mt-0 sm:text-[14px]">
              {f.accent ? <em className="font-semibold text-blue not-italic">{f.accent}</em> : null}
              {f.accent ? " " : null}
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
