import { useMemo, useRef, useState } from "react";
import { Link } from "@/app/router";
import { usePageMeta } from "@/app/meta";
import { ExternalIcon, StatusBadge } from "@/components/Bits";
import { Mask } from "@/components/Mask";
import { categories, projectPath, projects, statuses } from "@/content/projects";
import type { Category, Project, Status } from "@/content/types";
import { ProjectVisual } from "@/graphics/ProjectVisual";
import { themeVars } from "@/lib/themeVars";
import { themes, usePageTheme } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";
import { Footer } from "@/sections/Contact";

type Sort = "featured" | "name" | "status" | "category";

function RepoAction({ p }: { p: Project }) {
  if (p.repo?.visibility === "public")
    return <a className="mono ulink inline-flex items-center gap-2" href={p.repo.url} target="_blank" rel="noopener noreferrer">GitHub <ExternalIcon /><span className="sr-only"> — {p.name} repository, opens in a new tab</span></a>;
  if (p.repo) return <span className="mono text-muted">Private repository — on request</span>;
  return <span className="mono text-muted">No repository yet</span>;
}

export default function Work() {
  usePageMeta("Work — the archive", "Every project by Yassen Taha Hussainy Elnasher: AI, environmental monitoring, research tooling, education software, games and physical STEM — searchable by category and status.", "/work");
  usePageTheme(themes.obsidian);
  const ref = useMotion<HTMLDivElement>([]);

  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "All">("All");
  const [st, setSt] = useState<Status | "All">("All");
  const [sort, setSort] = useState<Sort>("featured");
  const [hover, setHover] = useState<string>(projects[0].slug);
  const preview = useRef<HTMLDivElement>(null);
  const thumbs = useRef<Record<string, HTMLElement | null>>({});

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = projects.filter((p) =>
      (cat === "All" || p.category === cat) && (st === "All" || p.status === st) &&
      (!needle || [p.name, p.tagline, p.purpose, p.summary, p.category, ...p.stack.flatMap((s) => s.items)].join(" ").toLowerCase().includes(needle)),
    );
    const cmp: Record<Sort, (a: Project, b: Project) => number> = {
      featured: (a, b) => a.rank - b.rank,
      name: (a, b) => a.name.localeCompare(b.name),
      status: (a, b) => statuses.indexOf(a.status) - statuses.indexOf(b.status) || a.rank - b.rank,
      category: (a, b) => a.category.localeCompare(b.category) || a.rank - b.rank,
    };
    return out.sort(cmp[sort]);
  }, [q, cat, st, sort]);

  const active = list.find((p) => p.slug === hover) ?? list[0];
  const dirty = q || cat !== "All" || st !== "All" || sort !== "featured";
  const clear = () => { setQ(""); setCat("All"); setSt("All"); setSort("featured"); };
  const flipFor = (p: Project) => () => (window.matchMedia("(min-width:1024px)").matches ? preview.current?.querySelector<HTMLElement>("[data-flip]") ?? null : thumbs.current[p.slug]?.querySelector<HTMLElement>("[data-flip]") ?? null);

  return (
    <>
      <div ref={ref}>
        <header className="wrap pb-12 pt-40 md:pt-48">
          <p className="mono mb-6 flex items-center gap-3" data-fade><span className="text-accent">Archive</span><span className="h-px w-10 bg-current opacity-40" />{projects.length} entries · every status stated</p>
          <h1 className="display t-mega"><Mask text="The *work.*" /></h1>
          <p className="lede mt-8 text-muted" data-fade>Systems, studies and unfinished experiments. Nothing here is rounded up: each entry carries its real status, and projects without genuine screenshots get a generative composition instead of a mock-up.</p>
        </header>

        <section aria-label="Filters" className="wrap border-y border-line py-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <label htmlFor="q" className="mono mb-2 block text-muted">Search</label>
              <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, purpose, technology…" className="min-h-12 w-full border border-line bg-transparent px-4 text-[1rem] focus:border-accent" />
            </div>
            <div className="lg:col-span-8">
              <p className="mono mb-2 text-muted" id="lbl-cat">Category</p>
              <div role="group" aria-labelledby="lbl-cat" className="flex flex-wrap gap-2">
                {(["All", ...categories] as const).map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
              </div>
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <p className="mono mb-2 text-muted" id="lbl-st">Status</p>
              <div role="group" aria-labelledby="lbl-st" className="flex flex-wrap gap-2">
                {(["All", ...statuses] as const).map((s) => <button key={s} className="chip" aria-pressed={st === s} onClick={() => setSt(s)}>{s}</button>)}
              </div>
            </div>
            <div className="flex flex-wrap items-end gap-4 lg:col-span-4 lg:col-start-1 lg:row-start-2">
              <div>
                <label htmlFor="sort" className="mono mb-2 block text-muted">Sort</label>
                <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="min-h-12 border border-line bg-bg px-3 text-[1rem]">
                  <option value="featured">Featured order</option><option value="name">Name A–Z</option><option value="status">Status</option><option value="category">Category</option>
                </select>
              </div>
              <button className="chip" onClick={clear} disabled={!dirty} style={{ opacity: dirty ? 1 : 0.4 }}>Clear filters</button>
            </div>
          </div>
          <p className="mono mt-6 text-muted" role="status" aria-live="polite">{list.length} of {projects.length} entries{dirty ? " match" : ""}</p>
        </section>

        <div className="wrap grid gap-10 py-14 lg:grid-cols-12">
          <ol className="lg:col-span-7" aria-label="Projects">
            {list.length === 0 && (
              <li className="border-b border-line py-16"><p className="display t-md">Nothing matches that combination.</p><button className="btn mt-6" onClick={clear}>Clear filters</button></li>
            )}
            {list.map((p, i) => (
              <li key={p.slug} className="group border-b border-line py-8" onMouseEnter={() => setHover(p.slug)} onFocusCapture={() => setHover(p.slug)}>
                <div className="grid gap-5 sm:grid-cols-[auto_1fr]">
                  <span className="mono pt-3 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div ref={(el) => { thumbs.current[p.slug] = el; }} className="mb-5 aspect-[16/9] overflow-hidden lg:hidden" style={themeVars(p.theme)}>
                      <ProjectVisual project={p} />
                    </div>
                    <h2 className="display transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-3" style={{ fontSize: "clamp(2.2rem,4.6vw,4.6rem)", lineHeight: 0.95 }}>
                      <Link to={projectPath(p)} flip={flipFor(p)} className="hover:text-accent focus-visible:text-accent">{p.name}</Link>
                    </h2>
                    <p className="mono mt-3 text-muted">{p.tagline}</p>
                    <p className="mt-4 max-w-[58ch]">{p.purpose}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
                      <span className="mono">{p.category}</span>
                      <StatusBadge status={p.status} confirmed={p.statusConfirmed} />
                      <Link to={projectPath(p)} flip={flipFor(p)} className="mono ulink">{p.kind === "research" ? "Research page" : "Case study"} →</Link>
                      <RepoAction p={p} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <aside className="hidden lg:col-span-5 lg:block" aria-hidden="true">
            <div className="sticky top-28">
              {active && (
                <div ref={preview} key={active.slug} className="reveal-in relative aspect-[4/5] overflow-hidden" style={themeVars(active.theme)}>
                  <ProjectVisual project={active} />
                  {!active.images.length && <span className="display t-lg absolute bottom-4 left-5 right-5 leading-[0.88]" style={{ textShadow: `0 0 30px ${active.theme.bg}` }}>{active.name}</span>}
                  <span className="mono absolute left-4 top-4 bg-bg px-2 py-1 text-fg">{active.category}</span>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </>
  );
}
