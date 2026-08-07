/**
 * Drawing-style section header: figure number, title, rule, and a caption
 * pinned to the right the way a drawing sheet labels its views.
 */

interface SectionHeadProps {
  figure: string;
  title: string;
  caption?: string;
  id?: string;
}

export function SectionHead({ figure, title, caption, id }: SectionHeadProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 px-5 pt-11 sm:px-8 lg:px-14">
      <span className="font-mono text-[11px] tracking-[0.14em] text-rust">{figure}</span>
      <h2 id={id} className="text-[20px] font-semibold tracking-[-0.022em] sm:text-[22px]">
        {title}
      </h2>
      <span aria-hidden className="hidden h-px min-w-6 flex-1 bg-line sm:block" />
      {caption ? (
        <span className="font-mono text-[11px] tracking-[0.04em] text-ink-3">{caption}</span>
      ) : null}
    </div>
  );
}
