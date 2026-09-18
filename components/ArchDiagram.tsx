import type { Diagram, DiagramBox, Runtime } from "@/content/diagrams";

/* Palette mirrors the CSS tokens. SVG presentation attributes need literals. */
const INK = "#14161A";
const INK_2 = "#4A5058";
const INK_3 = "#6C7178";
const LINE_2 = "#BEBAAF";
const PAPER = "#F6F5F1";
const BLUE = "#1D4ED8";
const RUST = "#C2410C";
const AMBER = "#B45309";
const TEAL = "#0F766E";

const RUNTIME: Record<Runtime, { label: string; color: string }> = {
  node: { label: "node", color: BLUE },
  py: { label: "py", color: AMBER },
  php: { label: "php", color: INK_2 },
  go: { label: "go", color: TEAL },
};

function RuntimeBadge({ box }: { box: DiagramBox }) {
  if (!box.runtime) return null;
  const { label, color } = RUNTIME[box.runtime];
  const w = label.length * 6 + 12;
  const x = box.x + box.w - w - 8;
  const y = box.y + 8;
  return (
    <g>
      <rect x={x} y={y} width={w} height={14} fill="#fff" stroke={color} strokeWidth={0.9} rx={1} />
      <text
        x={x + w / 2}
        y={y + 10}
        fontSize={8.5}
        fill={color}
        textAnchor="middle"
        letterSpacing="0.06em"
      >
        {label}
      </text>
    </g>
  );
}

function Box({ box }: { box: DiagramBox }) {
  const { x, y, w, h, title, lines = [], emphasis, muted } = box;

  // A muted box with no body lines is a single-line infrastructure bar:
  // centre its label instead of hanging it from the top.
  const isBar = muted && lines.length === 0;
  const titleY = isBar ? y + h / 2 + 3.5 : y + 22;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={emphasis ? "url(#hatch)" : muted ? PAPER : "#fff"}
        stroke={emphasis ? BLUE : muted ? LINE_2 : INK}
        strokeWidth={emphasis ? 1.5 : 1}
      />
      <text
        x={x + 14}
        y={titleY}
        fontSize={emphasis ? 13 : isBar ? 10 : muted ? 10.5 : 12.5}
        fontWeight={muted ? 400 : 600}
        fill={emphasis ? BLUE : muted ? INK_2 : INK}
      >
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + 14}
          y={titleY + 17 + i * 12}
          fontSize={9.5}
          fill={emphasis ? BLUE : INK_2}
        >
          {line}
        </text>
      ))}
      <RuntimeBadge box={box} />
    </g>
  );
}

export function ArchDiagram({ diagram }: { diagram: Diagram }) {
  const { width, height, zones, boxes, flows, notes, legend, id, caption, figure, title } = diagram;
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;

  return (
    <figure className="mx-5 mt-5 mb-10 sm:mx-8 lg:mx-14">
      <div className="relative border border-line-2 bg-paper-2">
        {/* corner ticks, the way a drawing frames its border */}
        <span aria-hidden className="absolute -top-px -left-px size-2.5 border border-line-2" />
        <span aria-hidden className="absolute -top-px -right-px size-2.5 border border-line-2" />
        <span aria-hidden className="absolute -bottom-px -left-px size-2.5 border border-line-2" />
        <span aria-hidden className="absolute -right-px -bottom-px size-2.5 border border-line-2" />

        <div className="pan-x">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-labelledby={`${titleId} ${descId}`}
            className="block h-auto w-full min-w-[880px]"
          >
            <title id={titleId}>{`${figure}: ${title}`}</title>
            <desc id={descId}>{caption}</desc>

            <defs>
              <marker
                id={`${id}-ah`}
                viewBox="0 0 10 10"
                refX={9}
                refY={5}
                markerWidth={7}
                markerHeight={7}
                orient="auto"
              >
                <path d="M0 0L10 5L0 10z" fill={INK_2} />
              </marker>
              <marker
                id={`${id}-ah-blue`}
                viewBox="0 0 10 10"
                refX={9}
                refY={5}
                markerWidth={7}
                markerHeight={7}
                orient="auto"
              >
                <path d="M0 0L10 5L0 10z" fill={BLUE} />
              </marker>
              <pattern
                id="hatch"
                width={6}
                height={6}
                patternTransform="rotate(45)"
                patternUnits="userSpaceOnUse"
              >
                <rect width={6} height={6} fill="#fff" />
                <line x1={0} y1={0} x2={0} y2={6} stroke={BLUE} strokeWidth={1} opacity={0.16} />
              </pattern>
            </defs>

            <g fontFamily="var(--font-mono)">
              {zones.map((z) => (
                <g key={z.label}>
                  <rect
                    x={z.x}
                    y={z.y}
                    width={z.w}
                    height={z.h}
                    fill="none"
                    stroke={LINE_2}
                    strokeDasharray="4 4"
                  />
                  <text x={z.x + 8} y={z.y - 6} fontSize={10} letterSpacing="1.6" fill={INK_3}>
                    {z.label}
                  </text>
                </g>
              ))}

              {boxes.map((b) => (
                <Box key={`${b.x}-${b.y}-${b.title}`} box={b} />
              ))}

              {flows.map((f) => (
                <path
                  key={f.d}
                  d={f.d}
                  fill="none"
                  stroke={f.accent ? BLUE : INK_2}
                  strokeWidth={f.accent ? 1.4 : 1}
                  strokeDasharray={f.kind === "async" ? "4 3" : undefined}
                  markerEnd={`url(#${id}-${f.accent ? "ah-blue" : "ah"})`}
                />
              ))}

              {notes.map((n) => (
                <g key={n.index}>
                  <circle cx={n.fromX} cy={n.fromY} r={2.5} fill={RUST} />
                  <line
                    x1={n.fromX}
                    y1={n.fromY}
                    x2={n.textX - 8}
                    y2={n.fromY}
                    stroke={RUST}
                    strokeWidth={1}
                  />
                  {n.lines.map((line, i) => (
                    <text
                      key={line}
                      x={n.textX}
                      y={n.textY + i * 13}
                      fontSize={10}
                      fill={RUST}
                    >
                      {i === 0 ? `[${n.index}] ${line}` : line}
                    </text>
                  ))}
                </g>
              ))}

              <g>
                <line
                  x1={legend.x}
                  y1={legend.y}
                  x2={legend.x + 124}
                  y2={legend.y}
                  stroke={LINE_2}
                />
                <line
                  x1={legend.x + 2}
                  y1={legend.y + 16}
                  x2={legend.x + 24}
                  y2={legend.y + 16}
                  stroke={BLUE}
                  strokeWidth={1.4}
                />
                <text x={legend.x + 32} y={legend.y + 20} fontSize={9.5} fill={INK_2}>
                  sync request
                </text>
                <line
                  x1={legend.x + 2}
                  y1={legend.y + 32}
                  x2={legend.x + 24}
                  y2={legend.y + 32}
                  stroke={INK_2}
                  strokeDasharray="4 3"
                />
                <text x={legend.x + 32} y={legend.y + 36} fontSize={9.5} fill={INK_2}>
                  async / queued
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>

      <figcaption className="mt-2 font-mono text-[10.5px] leading-[1.6] text-ink-3">
        {figure} · {caption}
        <span className="no-print ml-1.5 lg:hidden">Scroll the drawing sideways to pan.</span>
      </figcaption>
    </figure>
  );
}
