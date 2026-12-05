import { Link } from "@/app/router";
import { usePageMeta } from "@/app/meta";
import { StatusBadge } from "@/components/Bits";
import { Gallery } from "@/components/Gallery";
import { Mask } from "@/components/Mask";
import { MaturityTrack } from "@/components/MaturityTrack";
import { bySlug, projectPath } from "@/content/projects";
import { research } from "@/content/research";
import { maturityOrder, type ResearchEntry } from "@/content/types";
import { themeVars } from "@/lib/themeVars";
import { themes, usePageTheme } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";
import { Footer } from "@/sections/Contact";
import NotFound from "./NotFound";

const defs: Record<string, string> = {
  Concept: "An idea described. Nothing built or tested.",
  "Proposed research": "Question, method and plan written down; not yet run.",
  "Experiment in progress": "Building or data collection under way. No conclusions yet.",
  Prototype: "A working artefact exists and is being evaluated.",
  "Completed experiment": "The method was run to completion and results are recorded.",
  "Verified result": "Results were checked independently or against a reference.",
};
const documented = (r: ResearchEntry) => r.fields.filter((f) => f.content !== null).length;

function Index() {
  usePageMeta("Research & experiments", "Research and engineering stories by Yassen Taha Hussainy Elnasher: an in-progress food-packaging capstone, a food shelf-life sensing concept and a leakage-free machine-learning study — each labelled by maturity.", "/research");
  usePageTheme(themes.obsidian);
  const ref = useMotion<HTMLDivElement>([]);
  return (
    <>
      <div ref={ref}>
        <header className="wrap pb-16 pt-40 md:pt-48">
          <p className="mono mb-6 flex items-center gap-3" data-fade><span className="text-accent">Lab</span><span className="h-px w-10 bg-current opacity-40" />Research & experiments</p>
          <h1 className="display t-mega"><Mask text="Evidence, *labelled.*" /></h1>
          <p className="lede mt-8 text-muted" data-fade>A concept is not an experiment, and an experiment is not a result. Every story here sits on a six-stage track so you can see exactly how far it has gone — empty slots stay empty until real evidence exists.</p>
        </header>

        <section className="wrap border-t border-line py-14" aria-label="Maturity stages">
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
            {maturityOrder.map((m, i) => (
              <li key={m} data-fade><p className="mono mb-2 text-accent">{String(i + 1).padStart(2, "0")}</p><p className="display t-sm mb-2">{m}</p><p className="text-[0.92rem] text-muted">{defs[m]}</p></li>
            ))}
          </ol>
        </section>

        <section className="wrap grid gap-6 pb-28 pt-6" aria-label="Research stories">
          {research.map((r, i) => (
            <Link key={r.slug} to={`/research/${r.slug}`} className="group grid gap-8 p-6 transition-transform duration-700 hover:-translate-y-1 md:grid-cols-12 md:p-10" style={themeVars(r.theme)} data-fade>
              <div className="md:col-span-5">
                <p className="mono mb-6">{String(i + 1).padStart(2, "0")} · <StatusBadge status={r.status} /></p>
                <h2 className="display t-lg">{r.name}</h2>
                <p className="mt-4 max-w-[34ch] opacity-80">{r.tagline}</p>
                {r.iterations && <p className="mono mt-5 opacity-80">Iterations: {r.iterations.join(" → ")}</p>}
              </div>
              <div className="flex flex-col justify-end gap-6 md:col-span-6 md:col-start-7">
                <MaturityTrack current={r.maturity} />
                <p className="mono flex justify-between border-t border-current/30 pt-4"><span>{documented(r)} of {r.fields.length} sections documented</span><span className="transition-transform duration-500 group-hover:translate-x-2">Open →</span></p>
              </div>
            </Link>
          ))}
        </section>
      </div>
      <Footer />
    </>
  );
}

function Entry({ r }: { r: ResearchEntry }) {
  usePageMeta(`${r.name} — research`, r.tagline, `/research/${r.slug}`);
  usePageTheme(r.theme);
  const ref = useMotion<HTMLDivElement>([r.slug]);
  const idx = research.findIndex((x) => x.slug === r.slug);
  const nxt = research[(idx + 1) % research.length];
  const proj = r.projectSlug ? bySlug(r.projectSlug) : undefined;
  const fallbackProj = bySlug(r.slug);

  return (
    <>
      <div ref={ref} className="bg-bg text-fg" style={themeVars(r.theme)}>
        <header className="wrap pb-16 pt-40 md:pt-48">
          <p className="mono mb-8 flex flex-wrap items-center gap-x-6 gap-y-2" data-fade><Link to="/research" className="ulink">← Research</Link><StatusBadge status={r.status} /></p>
          <h1 className="display t-mega"><Mask text={r.name} /></h1>
          <p className="display t-md mt-8 max-w-[28ch]" data-fade>{r.tagline}</p>
          <div className="mt-14 max-w-4xl" data-fade><MaturityTrack current={r.maturity} /></div>
          {r.iterations && (
            <p className="mono mt-10 flex flex-wrap items-center gap-3" data-fade>Iterations of this capstone:{r.iterations.map((x) => <span key={x} className="chip !min-h-0 !py-1.5">{x}</span>)}</p>
          )}
        </header>

        <section className="wrap border-t border-line" aria-label="Lab notebook">
          {r.fields.map((f, i) => (
            <div key={f.label} className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8">
              <p className="mono md:col-span-3" data-fade><span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {f.label}</p>
              <div className="md:col-span-8 md:col-start-5" data-fade>
                {f.content === null ? (
                  <p className="border border-dashed border-line p-5 text-muted"><span className="mono mb-2 block">Awaiting documented evidence</span>To be filled from real notes, photographs or measurements — not before.</p>
                ) : Array.isArray(f.content) ? (
                  <ul className="space-y-2">{f.content.map((c) => <li key={c} className="flex gap-3"><span className="mono text-accent">→</span>{c}</li>)}</ul>
                ) : (
                  <p className="prose text-[1.12rem]">{f.content}</p>
                )}
              </div>
            </div>
          ))}
        </section>

        <section className="wrap py-16" aria-label="Evidence images">
          {r.images.length ? (
            <Gallery items={r.images.map((k) => ({ key: k }))} />
          ) : (
            <p className="mono border border-dashed border-line p-6 text-muted">No prototype photographs, diagrams or experiment images have been added. Only real documentation will appear here.</p>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            {proj && <Link to={projectPath(proj)} className="btn btn-primary">Open the engineering project <span className="arr">→</span></Link>}
            {!proj && fallbackProj && <Link to="/work" className="btn">See it in the archive</Link>}
            <Link to="/contact" className="btn">Ask about this research</Link>
          </div>
        </section>

        <Link to={`/research/${nxt.slug}`} className="group block border-t border-line py-24" style={themeVars(nxt.theme)}>
          <div className="wrap"><p className="mono mb-4">Next story <span className="inline-block transition-transform duration-500 group-hover:translate-x-3">→</span></p><p className="display t-xl">{nxt.name}</p></div>
        </Link>
      </div>
      <Footer />
    </>
  );
}

export default function Research({ slug }: { slug?: string }) {
  if (!slug) return <Index />;
  const r = research.find((x) => x.slug === slug);
  return r ? <Entry r={r} /> : <NotFound />;
}
