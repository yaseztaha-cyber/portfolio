import type { ReactNode } from "react";
import { Link } from "@/app/router";
import { usePageMeta } from "@/app/meta";
import { Accordion, ExternalIcon, StatusBadge } from "@/components/Bits";
import { Gallery } from "@/components/Gallery";
import { Mask } from "@/components/Mask";
import { disciplines, profile } from "@/content/profile";
import { bySlug, nextOf, projectPath } from "@/content/projects";
import type { Project } from "@/content/types";
import { ArchitectureDiagram } from "@/diagrams/ArchitectureDiagram";
import { ProjectArt } from "@/graphics/ProjectArt";
import { ProjectVisual } from "@/graphics/ProjectVisual";
import { themeVars } from "@/lib/themeVars";
import { usePageTheme } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";
import { Footer } from "@/sections/Contact";
import NotFound from "./NotFound";

const Block = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
  <section className="border-t border-line py-16 md:py-24" aria-labelledby={`b-${n}`}>
    <div className="wrap grid gap-8 md:grid-cols-12">
      <div className="md:col-span-3">
        <div className="md:sticky md:top-28">
          <p className="mono mb-3 text-accent">{n}</p>
          <h2 id={`b-${n}`} className="display t-sm" data-fade>{title}</h2>
        </div>
      </div>
      <div className="md:col-span-9">{children}</div>
    </div>
  </section>
);

function Cover({ p }: { p: Project }) {
  const len = p.name.length;
  const size = `clamp(3.2rem, ${len > 18 ? 9 : len > 10 ? 12 : 16}vw, ${len > 18 ? 11 : 17}rem)`;
  const name = (
    <h1 className="display break-words" style={{ fontSize: size, lineHeight: 0.88, letterSpacing: "-0.035em" }}>
      <Mask text={p.name} chars className="inline" />
    </h1>
  );
  const meta = (
    <div className="mono flex flex-wrap items-center gap-x-6 gap-y-2">
      <StatusBadge status={p.status} confirmed={p.statusConfirmed} />
      <span>{p.category}</span>
    </div>
  );
  return (
    <header className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" data-cover>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div data-parallax="0.07" className="absolute inset-x-0 -inset-y-[8%]">
          <ProjectVisual project={p} eager flip={false} />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, var(--bg) 2%, color-mix(in oklab, var(--bg) 62%, transparent) 48%, color-mix(in oklab, var(--bg) 34%, transparent) 100%)" }} />
      </div>
      <div className="wrap flex flex-1 flex-col pb-10 pt-32">
        {p.coverVariant === "monolith" && (
          <>
            <div data-fade>{meta}</div>
            <div className="mt-auto">
              {name}
              <div className="mt-8 grid gap-6 md:grid-cols-12">
                <p className="display t-sm md:col-span-5" data-fade>{p.tagline}</p>
                <p className="max-w-[52ch] md:col-span-5 md:col-start-8" data-fade>{p.summary}</p>
              </div>
            </div>
          </>
        )}
        {p.coverVariant === "split" && (
          <div className="grid flex-1 gap-8 md:grid-cols-12">
            <div className="flex flex-col justify-between md:col-span-8">
              <div data-fade>{meta}</div>
              <div>{name}<p className="display t-md mt-6 max-w-[24ch]" data-fade>{p.tagline}</p></div>
            </div>
            <div className="flex flex-col justify-end gap-6 md:col-span-3 md:col-start-10" data-fade>
              <p className="mono vertical hidden self-end text-muted md:block">{p.category}</p>
              <p>{p.summary}</p>
            </div>
          </div>
        )}
        {p.coverVariant === "ledger" && (
          <>
            <p className="display t-md max-w-[26ch]" data-fade>{p.tagline}</p>
            <div className="mt-auto">
              {name}
              <dl className="mono mt-10 grid grid-cols-2 gap-6 border-t border-line pt-5 md:grid-cols-4">
                <div><dt className="text-muted">Status</dt><dd className="mt-1"><StatusBadge status={p.status} confirmed={p.statusConfirmed} /></dd></div>
                <div><dt className="text-muted">Category</dt><dd className="mt-1">{p.category}</dd></div>
                <div><dt className="text-muted">Stack</dt><dd className="mt-1 normal-case tracking-normal">{p.stack[0]?.items.slice(0, 3).join(" · ") ?? "To be documented"}</dd></div>
                <div><dt className="text-muted">Repository</dt><dd className="mt-1">{p.repo?.visibility === "public" ? "Public" : p.repo ? "Private" : "—"}</dd></div>
              </dl>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

function Study({ p }: { p: Project }) {
  usePageMeta(`${p.name} — case study`, p.summary, projectPath(p));
  usePageTheme(p.theme);
  const ref = useMotion<HTMLDivElement>([p.slug]);
  const nxt = nextOf(p.slug);
  const gaps = profile.showEvidenceGaps && p.missingEvidence.length > 0;

  const sections: { title: string; node: ReactNode }[] = [
    {
      title: "Summary & the problem",
      node: (
        <div className="space-y-10">
          <p className="lede !max-w-[40ch] text-[clamp(1.4rem,2.2vw,2rem)] leading-snug" data-fade>{p.summary}</p>
          <div className="prose" data-fade><p className="mono mb-3 text-muted">The problem</p><p>{p.problem}</p></div>
          <div className="prose" data-fade><p className="mono mb-3 text-muted">Intended users</p><p>{p.users}</p></div>
        </div>
      ),
    },
    { title: "Why it exists", node: <p className="prose text-[1.15rem]" data-fade>{p.why}</p> },
    {
      title: "My role",
      node: (
        <div className="space-y-6" data-fade>
          <p className="prose text-[1.15rem]">{p.role}</p>
          <p className="mono flex flex-wrap gap-2">{p.disciplines.map((d) => <span key={d} className="chip !min-h-0 !py-1.5">{disciplines.find((x) => x.id === d)?.label}</span>)}</p>
        </div>
      ),
    },
  ];

  if (p.features.length)
    sections.push({
      title: "What is implemented",
      node:
        p.featureLayout === "index" ? (
          <ol className="border-t border-line">
            {p.features.map((f, i) => (
              <li key={f.title} className="group grid gap-3 border-b border-line py-7 transition-[padding] duration-500 hover:pl-3 md:grid-cols-12 md:gap-8" data-fade>
                <span className="mono text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display t-sm md:col-span-4">{f.title}</h3>
                <p className="md:col-span-7 text-muted group-hover:text-fg">{f.body}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {p.features.map((f, i) => (
              <li key={f.title} className="border-t border-accent pt-5" data-fade>
                <p className="mono mb-3 text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display t-sm mb-3">{f.title}</h3>
                <p className="text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        ),
    });

  sections.push({
    title: "Visual system",
    node: p.images.length ? (
      <div className="space-y-5">
        <Gallery items={p.images.map((k, i) => ({ key: k, caption: p.imageCaptions?.[i] }))} />
        <p className="mono text-muted">Genuine screenshots from the project’s own documentation.</p>
      </div>
    ) : (
      <figure data-fade>
        <div className="relative aspect-[16/8] overflow-hidden border border-line">
          <ProjectArt slug={p.slug} category={p.category} theme={p.theme} className="h-full w-full" />
          <span className="display t-lg absolute bottom-4 left-5 leading-[0.9]">{p.name}</span>
        </div>
        <figcaption className="mono mt-4 max-w-[70ch] text-muted">Generative composition — not a screenshot. No genuine screenshots of {p.name} have been added yet{p.mediaNote ? `. ${p.mediaNote}` : "."}</figcaption>
      </figure>
    ),
  });

  if (p.diagram) sections.push({ title: `Architecture — ${p.diagram.title}`, node: <ArchitectureDiagram diagram={p.diagram} /> });

  if (p.stack.length)
    sections.push({
      title: "Technology stack",
      node: (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {p.stack.map((g) => (
            <div key={g.group} data-fade>
              <p className="mono mb-3 text-accent">{g.group}</p>
              <ul className="space-y-1.5">{g.items.map((i) => <li key={i} className="border-b border-line pb-1.5">{i}</li>)}</ul>
            </div>
          ))}
        </div>
      ),
    });

  if (p.decisions.length)
    sections.push({ title: "Technical decisions", node: <div className="border-b border-line">{p.decisions.map((d, i) => <Accordion key={d.title} title={d.title} index={String(i + 1).padStart(2, "0")} defaultOpen={i === 0}><p>{d.body}</p></Accordion>)}</div> });

  if (p.challenges.length)
    sections.push({
      title: "Engineering challenges",
      node: (
        <div className="space-y-10">
          {p.challenges.map((c) => (
            <div key={c.challenge} className="grid gap-4 md:grid-cols-2 md:gap-10" data-fade>
              <div><p className="mono mb-2 text-accent2">Challenge</p><p className="display t-sm">{c.challenge}</p></div>
              <div><p className="mono mb-2 text-accent">How it was addressed</p><p className="text-muted">{c.response}</p></div>
            </div>
          ))}
        </div>
      ),
    });

  const list = (items: string[]) => <ul className="space-y-4">{items.map((t) => <li key={t} className="flex gap-4" data-fade><span className="mono mt-1 text-accent">→</span><span className="prose">{t}</span></li>)}</ul>;
  sections.push({ title: "Testing & verification", node: p.verification.length ? list(p.verification) : <p className="mono text-muted">No test evidence has been documented yet.</p> });
  sections.push({ title: "Results & evidence", node: p.results.length ? list(p.results) : <p className="mono text-muted">No measured results are claimed.</p> });
  sections.push({
    title: "Limitations",
    node: (
      <div className="border-l-2 border-accent2 pl-6" data-fade>
        <p className="mono mb-4 text-accent2">Stated plainly</p>
        {p.limitations.length ? list(p.limitations) : <p className="mono text-muted">To be documented.</p>}
      </div>
    ),
  });
  sections.push({
    title: "Status & what's next",
    node: (
      <div className="space-y-8">
        <div data-fade>
          <StatusBadge status={p.status} confirmed={p.statusConfirmed} className="!text-[0.85rem]" />
          {!p.statusConfirmed && <p className="mono mt-3 text-muted">* Inferred from repository wording; awaiting confirmation.</p>}
        </div>
        {p.future.length > 0 && list(p.future)}
      </div>
    ),
  });
  sections.push({
    title: "Repository & links",
    node: (
      <div className="flex flex-wrap gap-3" data-fade>
        {p.demo && <a className="btn btn-primary" href={p.demo.url} target="_blank" rel="noopener noreferrer">{p.demo.label} <ExternalIcon /></a>}
        {p.repo?.visibility === "public" && <a className="btn" href={p.repo.url} target="_blank" rel="noopener noreferrer">View repository on GitHub <ExternalIcon /></a>}
        {p.repo?.visibility === "private" && <p className="mono">Private repository — contact me for access or a walkthrough.</p>}
        {!p.repo && <p className="mono text-muted">No repository is attached to this entry.</p>}
        <Link to="/contact" className="btn">Ask about this project</Link>
      </div>
    ),
  });
  if (gaps)
    sections.push({
      title: "Evidence still needed",
      node: (
        <div className="border border-dashed border-line p-6" data-fade>
          <p className="mono mb-4 text-muted">Open items for the author — nothing here is guessed.</p>
          <ul className="space-y-2">{p.missingEvidence.map((m) => <li key={m} className="flex gap-3"><span className="mono text-accent2">○</span>{m}</li>)}</ul>
        </div>
      ),
    });

  return (
    <div ref={ref} className="bg-bg text-fg" style={themeVars(p.theme)}>
      <Cover p={p} />
      {sections.map((s, i) => <Block key={s.title} n={String(i + 1).padStart(2, "0")} title={s.title}>{s.node}</Block>)}

      <section className="border-t border-line" aria-label="Next case study">
        <Link to={projectPath(nxt)} className="group block py-24 md:py-36" style={themeVars(nxt.theme)}>
          <div className="wrap">
            <p className="mono mb-6 flex items-center gap-3">Next case study <span className="transition-transform duration-500 group-hover:translate-x-3">→</span></p>
            <p className="display t-xl">{nxt.name}</p>
            <p className="mono mt-4 opacity-70">{nxt.tagline}</p>
          </div>
        </Link>
      </section>
      <Footer />
    </div>
  );
}

export default function CaseStudy({ slug }: { slug: string }) {
  const p = bySlug(slug);
  if (!p || p.kind === "research") return <NotFound />;
  return <Study p={p} />;
}
