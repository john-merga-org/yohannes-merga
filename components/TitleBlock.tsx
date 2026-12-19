import { profile } from "@/content/profile";

/**
 * The title block of a drawing sheet: who drew it, which revision, what scale,
 * and its current status. Doubles as the page's masthead.
 */
export function TitleBlock() {
  const fields = [
    { key: "Drawn by", value: "Y. Merga" },
    { key: "Revision", value: `${profile.revision} · ${profile.revisionDate}` },
    { key: "Scale", value: "~5 yrs : 1 page" },
    { key: "Status", value: profile.status, accent: true },
  ];

  return (
    <header className="grid border-b border-line lg:grid-cols-[1fr_248px]">
      <div className="px-5 pt-8 pb-7 sm:px-8 lg:border-r lg:border-line lg:px-14 lg:pt-9">
        <p className="font-mono text-[10.5px] tracking-[0.14em] text-rust uppercase">
          Sheet {profile.sheet.number} / {profile.sheet.of} · {profile.sheet.title}
        </p>
        <h1 className="mt-3 text-[34px] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-[40px] lg:text-[44px]">
          {profile.name}
        </h1>
        <p className="mt-3 font-mono text-[12px] tracking-[0.01em] text-ink-2 sm:text-[13px]">
          {profile.role}
          <span aria-hidden className="mx-2 text-line-2">
            ·
          </span>
          <span className="text-blue">{profile.stackLine}</span>
        </p>
      </div>

      <dl className="flex flex-col border-t border-line lg:border-t-0">
        {fields.map((f, idx) => (
          <div
            key={f.key}
            className={`px-5 py-2.5 sm:px-8 lg:px-[18px] ${
              idx === fields.length - 1 ? "" : "border-b border-line"
            }`}
          >
            <dt className="font-mono text-[9.5px] tracking-[0.13em] text-ink-3 uppercase">
              {f.key}
            </dt>
            <dd
              className={`mt-0.5 font-mono text-[12.5px] ${f.accent ? "text-teal" : "text-ink"}`}
            >
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
