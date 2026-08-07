import { roles } from "@/content/experience";

/**
 * Experience as a build log: when, what was built, and the chips that name the
 * tools. Each outcome states how it was measured, because an unmeasured claim
 * is not an outcome.
 */
export function BuildLog() {
  return (
    <ol className="mx-5 mt-4 mb-10 border-t border-line sm:mx-8 lg:mx-14">
      {roles.map((role) => (
        <li
          key={role.id}
          className="avoid-break grid gap-x-6 gap-y-4 border-b border-line py-5 lg:grid-cols-[132px_1fr_300px]"
        >
          <div className="font-mono text-[11.5px] tracking-[0.02em] text-ink-3 lg:pt-0.5">
            <b className="block text-[12px] font-medium text-ink">{role.when}</b>
            {role.duration} · {role.where}
          </div>

          <div>
            <h3 className="text-[16px] font-[620] tracking-[-0.014em] sm:text-[16.5px]">
              {role.title}
            </h3>
            <p className="mt-1 font-mono text-[12px] text-blue">
              {role.company}
              {role.scope ? (
                <span className="text-ink-2">
                  <span aria-hidden> · </span>
                  {role.scope}
                </span>
              ) : null}
            </p>
            <p className="mt-2 max-w-[58ch] text-[14px] leading-[1.6] text-ink-2">{role.summary}</p>

            <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {role.outcomes.map((o) => (
                <li key={o.claim} className="flex gap-2 text-[13px] leading-[1.5]">
                  <span aria-hidden className="mt-[7px] size-1 shrink-0 bg-rust" />
                  <span>
                    <span className="font-medium text-ink">{o.claim}</span>
                    <span className="text-ink-3">, measured by {o.measure}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="flex flex-wrap content-start gap-1.5 lg:pt-0.5">
            {role.chips.map((chip) => (
              <li
                key={chip.label}
                className={`border px-[7px] py-[2.5px] font-mono text-[10.5px] tracking-[0.02em] ${
                  chip.hot
                    ? "border-blue bg-blue-soft text-blue"
                    : "border-line-2 bg-paper text-ink-2"
                }`}
              >
                {chip.label}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
