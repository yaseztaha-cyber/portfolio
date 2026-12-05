import { Link } from "@/app/router";
import { MaturityTrack } from "@/components/MaturityTrack";
import { SectionHead, StatusBadge } from "@/components/Bits";
import { Mask } from "@/components/Mask";
import { profile } from "@/content/profile";
import { building, projectPath } from "@/content/projects";
import { research } from "@/content/research";
import { themes, ThemeZone } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";
import { themeVars } from "@/lib/themeVars";

export function ResearchTeaser() {
  const root = useMotion<HTMLElement>([]);
  return (
    <ThemeZone theme={themes.porcelain} as="section" className="relative py-28 md:py-44" id="research">
      <div ref={root as React.RefObject<HTMLDivElement>} className="wrap">
        <SectionHead index="06" eyebrow="Research & experiments" title="Where the work leaves *the screen.*">
          <p className="lede text-muted">Three stories, three different maturity levels. Each is labelled with exactly how far it has gone — an unfinished capstone is not presented as a result.</p>
        </SectionHead>
        <div className="grid gap-6 lg:grid-cols-3">
          {research.map((r) => (
            <Link key={r.slug} to={r.projectSlug ? `/research/${r.slug}` : `/research/${r.slug}`} className="group flex min-h-[26rem] flex-col justify-between p-7 transition-transform duration-700 hover:-translate-y-2" style={themeVars(r.theme)} data-fade>
              <div>
                <StatusBadge status={r.status} />
                <h3 className="display t-md mt-8">{r.name}</h3>
                <p className="mt-4 max-w-[34ch] opacity-80">{r.tagline}</p>
              </div>
              <div>
                <MaturityTrack current={r.maturity} compact />
                <p className="mono mt-4 flex justify-between"><span>{r.maturity}</span><span className="transition-transform duration-500 group-hover:translate-x-2">Open →</span></p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </ThemeZone>
  );
}

export function Building() {
  const root = useMotion<HTMLElement>([]);
  return (
    <ThemeZone theme={themes.obsidian} as="section" className="relative py-28 md:py-44" id="building">
      <div ref={root as React.RefObject<HTMLDivElement>} className="wrap">
        <SectionHead index="07" eyebrow="Currently building" title="In the workshop, *right now.*">
          <p className="mono text-muted">* Status inferred from repository wording — to be confirmed.</p>
        </SectionHead>
        <ul className="border-t border-line">
          {building.map((p) => (
            <li key={p.slug} className="border-b border-line" data-fade>
              <Link to={projectPath(p)} className="group grid items-center gap-3 py-6 transition-[padding] duration-500 hover:pl-4 md:grid-cols-12 md:gap-6">
                <span className="display t-md md:col-span-4" style={{ transition: "color .3s" }}>{p.name}</span>
                <span className="text-muted md:col-span-5">{p.purpose}</span>
                <span className="md:col-span-2"><StatusBadge status={p.status} confirmed={p.statusConfirmed} /></span>
                <span className="mono justify-self-end text-accent transition-transform duration-500 group-hover:translate-x-2 md:col-span-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ThemeZone>
  );
}

export function AboutTeaser() {
  const root = useMotion<HTMLElement>([]);
  const facts = [
    ["Name", profile.name],
    ["Role", profile.role],
    ["School", profile.school],
    ["Year", `${profile.grade} · class of ${profile.graduation}`],
  ];
  return (
    <ThemeZone theme={themes.porcelain} as="section" className="relative py-28 md:py-44" id="about">
      <div ref={root as React.RefObject<HTMLDivElement>} className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mono mb-8 flex items-center gap-3" data-fade><span className="text-accent">08</span><span className="h-px w-10 bg-current opacity-40" />About me</p>
          <h2 className="display t-xl"><Mask text="A student who *keeps the receipts.*" /></h2>
          <div className="mt-10 max-w-[56ch] space-y-5" data-fade>
            <p className="lede">{profile.journey[0].body}</p>
            <p className="text-muted">{profile.journey[2].body}</p>
          </div>
          <div className="mt-10" data-fade><Link to="/about" className="btn btn-primary">The human story <span className="arr">→</span></Link></div>
        </div>
        <dl className="self-end lg:col-span-4 lg:col-start-9" data-fade>
          {facts.map(([k, v]) => (
            <div key={k} className="border-t border-line py-5"><dt className="mono text-muted">{k}</dt><dd className="display t-sm mt-1">{v}</dd></div>
          ))}
          <div className="border-t border-line py-5"><dt className="mono text-muted">Interests</dt><dd className="mt-1 text-[0.95rem] text-muted">{profile.interestsLine}</dd></div>
        </dl>
      </div>
    </ThemeZone>
  );
}
