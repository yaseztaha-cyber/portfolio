import { useMemo, useState } from "react";
import { Link } from "@/app/router";
import { SectionHead } from "@/components/Bits";
import { disciplines } from "@/content/profile";
import { projectPath, projects } from "@/content/projects";
import { themes, ThemeZone } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";

const CX = 500, CY = 440, R1 = 150, R2 = 300;

/** Interactive map: inner ring = disciplines, outer ring = projects. Lines are generated from each project's `disciplines`. */
export function Disciplines() {
  const root = useMotion<HTMLElement>([]);
  const [active, setActive] = useState<string>("ai");
  const list = useMemo(() => projects.filter((p) => p.disciplines.length), []);

  const dPos = disciplines.map((d, i) => { const a = (i / disciplines.length) * Math.PI * 2 - Math.PI / 2; return { ...d, x: CX + Math.cos(a) * R1, y: CY + Math.sin(a) * R1 }; });
  const pPos = list.map((p, i) => { const a = (i / list.length) * Math.PI * 2 - Math.PI / 2 + 0.1; return { p, a, x: CX + Math.cos(a) * R2, y: CY + Math.sin(a) * R2 }; });
  const current = disciplines.find((d) => d.id === active)!;
  const related = list.filter((p) => p.disciplines.includes(current.id));

  return (
    <ThemeZone theme={themes.carbon} as="section" className="relative py-28 md:py-44" id="disciplines">
      <div ref={root as React.RefObject<HTMLDivElement>} className="wrap">
        <SectionHead index="04" eyebrow="Engineering disciplines" title="One person, *seven ways in.*">
          <p className="lede text-muted">The fields below are not a skills list. Each line on the map is a project that actually leans on that discipline.</p>
        </SectionHead>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul role="list" className="border-t border-line">
              {disciplines.map((d, i) => (
                <li key={d.id} className="border-b border-line">
                  <button
                    className="group flex w-full items-baseline gap-4 py-4 text-left" aria-pressed={active === d.id}
                    onMouseEnter={() => setActive(d.id)} onFocus={() => setActive(d.id)} onClick={() => setActive(d.id)}
                  >
                    <span className="mono w-6 text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`display t-sm transition-all duration-500 ${active === d.id ? "translate-x-3 text-accent" : "group-hover:translate-x-2"}`} style={{ fontSize: "clamp(1.5rem,2.4vw,2.3rem)" }}>{d.label}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div aria-live="polite" className="mt-8 min-h-[12rem]">
              <p className="max-w-[44ch] text-muted">{current.line}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {related.map((p) => (
                  <li key={p.slug}><Link to={projectPath(p)} className="chip inline-flex items-center">{p.name}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hidden lg:col-span-7 lg:block" data-fade>
            <svg viewBox="0 0 1000 880" className="w-full" role="img" aria-label={`Map linking ${disciplines.length} disciplines to ${list.length} projects. Currently highlighting ${current.label}: ${related.map((r) => r.name).join(", ")}.`}>
              <circle cx={CX} cy={CY} r={R1} fill="none" className="stroke-line" strokeDasharray="2 6" />
              <circle cx={CX} cy={CY} r={R2} fill="none" className="stroke-line" strokeDasharray="2 6" />
              {pPos.flatMap(({ p, x, y }) =>
                p.disciplines.map((did) => {
                  const d = dPos.find((q) => q.id === did)!;
                  const on = did === active;
                  return <path key={p.slug + did} d={`M${d.x},${d.y} Q${CX},${CY} ${x},${y}`} fill="none" className={on ? "stroke-accent" : "stroke-line"} strokeWidth={on ? 1.6 : 0.8} style={{ opacity: on ? 0.95 : 0.35, transition: "all .5s" }} />;
                }),
              )}
              {dPos.map((d) => (
                <g key={d.id} style={{ cursor: "pointer" }} onClick={() => setActive(d.id)}>
                  <circle cx={d.x} cy={d.y} r={d.id === active ? 13 : 7} className={d.id === active ? "fill-accent" : "fill-fg"} style={{ transition: "all .4s" }} />
                </g>
              ))}
              {pPos.map(({ p, a, x, y }) => {
                const on = p.disciplines.includes(current.id);
                const right = Math.cos(a) > 0;
                const lx = x + Math.cos(a) * 18, ly = y + Math.sin(a) * 18;
                return (
                  <Link key={p.slug} to={projectPath(p)} aria-label={p.name}>
                    <g style={{ cursor: "pointer", opacity: on ? 1 : 0.35, transition: "opacity .5s" }}>
                      <circle cx={x} cy={y} r={on ? 8 : 5} className={on ? "fill-accent2" : "fill-muted"} />
                      <text x={lx} y={ly + 4} textAnchor={Math.abs(Math.cos(a)) < 0.2 ? "middle" : right ? "start" : "end"} className="fill-fg" style={{ font: "500 12.5px var(--font-mono)", letterSpacing: ".04em" }}>
                        {p.name.length > 24 ? p.name.slice(0, 23) + "…" : p.name}
                      </text>
                    </g>
                  </Link>
                );
              })}
              <circle cx={CX} cy={CY} r="5" className="fill-accent" />
            </svg>
          </div>
        </div>
      </div>
    </ThemeZone>
  );
}
