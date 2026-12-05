import { useState } from "react";
import { Link } from "@/app/router";
import { SectionHead } from "@/components/Bits";
import { bySlug, projectPath } from "@/content/projects";
import { themes, ThemeZone } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";

const picks = ["researchforge", "pern-environmental-platform", "ocuscan", "stem-research-assistant"];

/** Problem → journey → result, pulled live from each case study's content. Limitations are shown with the result on purpose. */
export function Stories() {
  const root = useMotion<HTMLElement>([]);
  const [slug, setSlug] = useState(picks[0]);
  const p = bySlug(slug)!;
  const journey = p.challenges[0]
    ? { head: p.challenges[0].challenge, body: p.challenges[0].response }
    : { head: p.decisions[0]?.title ?? "", body: p.decisions[0]?.body ?? "" };

  const cols = [
    { n: "01", k: "The problem", head: p.tagline, body: p.problem },
    { n: "02", k: "The journey", head: journey.head, body: journey.body },
    { n: "03", k: "The result — and its limit", head: "What exists", body: `${p.results[0] ?? p.summary} Limit: ${p.limitations[0] ?? "to be documented."}` },
  ];

  return (
    <ThemeZone theme={themes.molten} as="section" className="relative py-28 md:py-44" id="stories">
      <div ref={root as React.RefObject<HTMLDivElement>} className="wrap">
        <SectionHead index="05" eyebrow="Deep project stories" title="Every project has a problem, a journey *and a result.*" />

        <div role="tablist" aria-label="Choose a project story" className="mb-14 flex flex-wrap gap-2" data-fade>
          {picks.map((s) => (
            <button key={s} role="tab" aria-selected={slug === s} className="chip" aria-pressed={slug === s} onClick={() => setSlug(s)}>{bySlug(s)!.name}</button>
          ))}
        </div>

        <div role="tabpanel" className="relative" aria-live="polite" key={slug}>
          <svg aria-hidden="true" viewBox="0 0 1000 40" preserveAspectRatio="none" className="mb-8 hidden h-10 w-full md:block">
            <path d="M0,20 C160,4 160,36 333,20 S500,4 666,20 S840,36 1000,20" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" data-draw />
            {[0, 333, 666, 1000].map((x) => <circle key={x} cx={x === 1000 ? 995 : x === 0 ? 5 : x} cy="20" r="5" fill="currentColor" />)}
          </svg>
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {cols.map((c) => (
              <article key={c.n} data-fade>
                <p className="mono mb-5">{c.n} — {c.k}</p>
                <h3 className="display t-md mb-5">{c.head}</h3>
                <p className="max-w-[44ch] text-[1.02rem]">{c.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-14" data-fade>
            <Link to={projectPath(p)} className="btn" flip={false}>Read the {p.name} case study <span className="arr">→</span></Link>
          </div>
        </div>
      </div>
    </ThemeZone>
  );
}
