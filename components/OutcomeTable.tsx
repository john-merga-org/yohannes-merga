import { measuredOutcomes } from "@/content/experience";

/**
 * Every headline number with the thing it was measured against, so a reviewer
 * can interrogate it rather than take it on faith.
 */
export function OutcomeTable() {
  return (
    <div className="mx-5 mt-4 mb-11 overflow-hidden border border-line bg-paper-2 sm:mx-8 lg:mx-14">
      <div className="hidden grid-cols-[1fr_128px_1.05fr_1.05fr] border-b border-line-2 bg-paper sm:grid">
        {["Metric", "Change", "Measured by", "Where"].map((h, i) => (
          <div
            key={h}
            className={`px-4 py-2.5 font-mono text-[9.5px] tracking-[0.14em] text-ink-3 uppercase ${
              i === 1 ? "text-right" : ""
            }`}
          >
            {h}
          </div>
        ))}
      </div>

      <dl className="divide-y divide-dashed divide-line">
        {measuredOutcomes.map((o) => (
          <div
            key={o.metric + o.where}
            className="grid gap-x-4 px-4 py-2.5 sm:grid-cols-[1fr_128px_1.05fr_1.05fr] sm:items-baseline sm:px-0"
          >
            <dt className="text-[13.5px] font-[580] tracking-[-0.008em] sm:px-4">{o.metric}</dt>
            <dd className="tnum order-first font-mono text-[15px] font-semibold text-blue sm:order-none sm:px-4 sm:text-right sm:text-[13px]">
              {o.value}
            </dd>
            <dd className="font-mono text-[11.5px] text-ink-2 sm:px-4 sm:text-[12px]">
              {o.measure}
            </dd>
            <dd className="font-mono text-[11.5px] text-ink-3 sm:px-4 sm:text-[12px]">{o.where}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
