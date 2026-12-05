import { useEffect, useMemo, useRef, useState } from "react";
import type { Diagram } from "@/content/types";

const NW = 178, NH = 56, COL = 236, GAP = 24, TOP = 54;

/**
 * Interactive architecture map generated entirely from content (Project.diagram).
 * Layers become columns; dashes travel along edges to show data direction; selecting a node
 * isolates its connections and explains its role. Under 700px it becomes an accessible stage list.
 */
export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1000);
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    /* the travelling dashes only run while the diagram is on screen */
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  const L = diagram.layers.length;
  const maxN = Math.max(...diagram.layers.map((l) => l.nodes.length));
  const H = TOP + maxN * (NH + GAP) + 10;
  const W = L * COL;

  const pos = useMemo(() => {
    const m = new Map<string, { x: number; y: number; layer: string; label: string; detail: string; note?: string }>();
    diagram.layers.forEach((layer, i) => {
      const n = layer.nodes.length;
      const startY = TOP + (maxN * (NH + GAP) - GAP - (n * NH + (n - 1) * GAP)) / 2;
      layer.nodes.forEach((node, j) => m.set(node.id, { x: i * COL + (COL - NW) / 2, y: startY + j * (NH + GAP), layer: layer.title, label: node.label, detail: node.detail, note: node.note }));
    });
    return m;
  }, [diagram, maxN]);

  const edges = diagram.edges.map(([a, b]) => ({ a, b, A: pos.get(a)!, B: pos.get(b)! })).filter((e) => e.A && e.B);
  const info = active ? pos.get(active) : null;
  const from = active ? diagram.edges.filter(([, b]) => b === active).map(([a]) => pos.get(a)?.label) : [];
  const to = active ? diagram.edges.filter(([a]) => a === active).map(([, b]) => pos.get(b)?.label) : [];
  const compact = w < 700;

  return (
    <figure ref={box} className="w-full">
      <figcaption className="mb-8 max-w-[60ch] text-muted">{diagram.caption}</figcaption>

      {!compact ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ ["--flow" as string]: visible ? "running" : "paused" }} role="group" aria-label={diagram.title}>
          {diagram.layers.map((l, i) => (
            <text key={l.title} x={i * COL + COL / 2} y={22} textAnchor="middle" className="fill-muted" style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {String(i + 1).padStart(2, "0")} · {l.title}
            </text>
          ))}
          {edges.map((e, i) => {
            const x1 = e.A.x + NW, y1 = e.A.y + NH / 2, x2 = e.B.x, y2 = e.B.y + NH / 2, dx = (x2 - x1) / 2;
            const d = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
            const hit = active && (e.a === active || e.b === active);
            const dim = active && !hit;
            return (
              <g key={i} style={{ opacity: dim ? 0.12 : 1, transition: "opacity .4s" }}>
                <path d={d} fill="none" className="stroke-line" strokeWidth="1.5" data-draw />
                <path d={d} fill="none" className={`flow-edge ${hit ? "stroke-accent" : "stroke-muted"}`} strokeWidth={hit ? 2.5 : 1.4} />
              </g>
            );
          })}
          {[...pos.entries()].map(([id, n]) => {
            const on = active === id;
            const related = active && diagram.edges.some(([a, b]) => (a === active && b === id) || (b === active && a === id));
            const dim = active && !on && !related;
            return (
              <g
                key={id} role="button" tabIndex={0} aria-pressed={on} aria-label={`${n.label} — ${n.layer}`}
                onMouseEnter={() => setActive(id)} onFocus={() => setActive(id)} onClick={() => setActive(id)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(id))}
                style={{ cursor: "pointer", opacity: dim ? 0.3 : 1, transition: "opacity .4s", outline: "none" }}
                className="group"
              >
                <rect x={n.x} y={n.y} width={NW} height={NH} rx="2" className={`fill-bg transition-colors ${on ? "stroke-accent" : "stroke-line"} group-focus-visible:stroke-accent`} strokeWidth={on ? 2 : 1.2} strokeDasharray={n.note ? "4 4" : undefined} />
                {on && <rect x={n.x} y={n.y} width={NW} height={NH} rx="2" className="fill-accent" opacity=".12" />}
                <text x={n.x + 14} y={n.y + (n.note ? 24 : 33)} className="fill-fg" style={{ font: "600 14px var(--font-sans)" }}>{n.label.length > 22 ? n.label.slice(0, 21) + "…" : n.label}</text>
                {n.note && <text x={n.x + 14} y={n.y + 42} className="fill-accent2" style={{ font: "500 9.5px var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{n.note}</text>}
              </g>
            );
          })}
        </svg>
      ) : (
        <ol className="space-y-7">
          {diagram.layers.map((l, i) => (
            <li key={l.title}>
              <p className="mono mb-3 text-muted">{String(i + 1).padStart(2, "0")} · {l.title}</p>
              <div className="flex flex-col gap-2">
                {l.nodes.map((n) => (
                  <button key={n.id} aria-pressed={active === n.id} onClick={() => setActive(n.id)} className={`min-h-12 border px-4 py-3 text-left font-semibold ${active === n.id ? "border-accent bg-accent/10" : "border-line"}`} style={n.note ? { borderStyle: "dashed" } : undefined}>
                    {n.label}{n.note && <span className="mono ml-2 text-accent2">{n.note}</span>}
                  </button>
                ))}
              </div>
              {i < L - 1 && <p aria-hidden="true" className="mono mt-3 text-muted">↓</p>}
            </li>
          ))}
        </ol>
      )}

      <div className="mt-8 grid min-h-[8.5rem] gap-6 border-t border-line pt-6 md:grid-cols-12" aria-live="polite">
        {info ? (
          <>
            <div className="md:col-span-4">
              <p className="mono text-accent">{info.layer}</p>
              <p className="display t-md mt-2">{info.label}</p>
              {info.note && <p className="mono mt-3 text-accent2">{info.note} — not independently verified</p>}
            </div>
            <p className="md:col-span-5">{info.detail}</p>
            <dl className="mono space-y-2 text-muted md:col-span-3">
              <div><dt className="inline">Receives from </dt><dd className="inline text-fg">{from && from.length ? from.join(", ") : "—"}</dd></div>
              <div><dt className="inline">Sends to </dt><dd className="inline text-fg">{to && to.length ? to.join(", ") : "—"}</dd></div>
            </dl>
          </>
        ) : (
          <p className="mono text-muted md:col-span-12">Hover, focus or select a node to follow how data moves through it.</p>
        )}
      </div>
    </figure>
  );
}
