import { specRows } from "@/content/skills";

/**
 * Specification table. Ordering is deliberate: Node and TypeScript lead,
 * Python follows, PHP is stated for what it actually was (legacy integration).
 * Underlined items are the daily drivers.
 */
export function SpecTable() {
  return (
    <div className="mx-5 mt-4 mb-11 overflow-hidden border border-line bg-paper-2 sm:mx-8 lg:mx-14">
      <div className="hidden grid-cols-[170px_1fr_78px] border-b border-line-2 bg-paper sm:grid">
        <div className="px-4 py-2.5 font-mono text-[9.5px] tracking-[0.14em] text-ink-3 uppercase">
          Category
        </div>
        <div className="px-4 py-2.5 font-mono text-[9.5px] tracking-[0.14em] text-ink-3 uppercase">
          Components
        </div>
        <div className="px-4 py-2.5 text-right font-mono text-[9.5px] tracking-[0.14em] text-ink-3 uppercase">
          Years
        </div>
      </div>

      <dl className="divide-y divide-dashed divide-line">
        {specRows.map((row) => (
          <div
            key={row.category}
            className="grid gap-x-4 px-4 py-3 sm:grid-cols-[170px_1fr_78px] sm:px-0"
          >
            <dt className="sm:px-4">
              <span className="text-[13.5px] font-[580] tracking-[-0.008em]">{row.category}</span>
              {row.note ? (
                <span className="mt-0.5 block font-mono text-[10px] leading-[1.5] text-ink-3">
                  {row.note}
                </span>
              ) : null}
            </dt>
            <dd className="mt-1 font-mono text-[12px] leading-[1.75] text-ink-2 sm:mt-0 sm:px-4">
              {row.items.map((item, idx) => (
                <span key={item.label}>
                  <span
                    className={
                      item.daily
                        ? "border-b-[1.5px] border-highlight font-medium text-ink"
                        : undefined
                    }
                  >
                    {item.label}
                  </span>
                  {idx < row.items.length - 1 ? <span aria-hidden>, </span> : null}
                </span>
              ))}
            </dd>
            <dd className="tnum mt-1 font-mono text-[12px] text-ink-3 sm:mt-0 sm:px-4 sm:text-right">
              <span className="sm:hidden">Years: </span>
              {row.years}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
