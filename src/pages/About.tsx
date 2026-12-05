import { Link } from "@/app/router";
import { usePageMeta } from "@/app/meta";
import { Mark } from "@/components/Nav";
import { Mask } from "@/components/Mask";
import { disciplines, profile } from "@/content/profile";
import { forDiscipline } from "@/content/projects";
import { themes, ThemeZone } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";
import { ContactSection, Footer } from "@/sections/Contact";

/** Generative identity plate — deliberately not a portrait. */
function Plate() {
  return (
    <figure className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-carbon text-chartreuse">
      <svg viewBox="0 0 400 500" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M-20,${470 - i * 10} C${90 + i * 6},${380 - i * 24} ${240 - i * 5},${120 + i * 14} 430,${60 + i * 18}`} fill="none" stroke={i % 5 === 0 ? "#FF713C" : "currentColor"} strokeOpacity={i % 5 === 0 ? 1 : 0.5} strokeWidth={i % 5 === 0 ? 1.8 : 1} data-draw />
        ))}
        <circle cx="388" cy="64" r="7" fill="#FF713C" />
        {[80, 160, 240, 320].map((x) => <line key={x} x1={x} x2={x} y1="0" y2="500" stroke="#F4F1E9" strokeOpacity=".08" />)}
      </svg>
      <div className="absolute left-5 top-5 text-porcelain"><Mark className="h-9 w-9" /></div>
      <figcaption className="mono absolute inset-x-5 bottom-5 flex justify-between text-porcelain"><span>{profile.firstName}</span><span>Generative plate — not a portrait</span></figcaption>
    </figure>
  );
}

export default function About() {
  usePageMeta("About", `${profile.name} is a ${profile.grade} student at ${profile.school} (class of ${profile.graduation}) who builds AI, environmental monitoring and educational software, and documents where it breaks.`, "/about");
  const ref = useMotion<HTMLDivElement>([]);

  return (
    <>
      <div ref={ref}>
        <ThemeZone theme={themes.obsidian} className="relative pb-24 pt-40 md:pt-48">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mono mb-8 flex items-center gap-3" data-fade><span className="text-accent">About</span><span className="h-px w-10 bg-current opacity-40" />The human story</p>
              <h1 className="display t-xl"><Mask text={`I'm *${profile.firstName}.* I build things, then I test them honestly.`} /></h1>
              <div className="mt-10 grid gap-8 md:grid-cols-2" data-fade>
                <p className="lede">My full name is {profile.name}. I'm in {profile.grade} at {profile.school}, and I expect to graduate in {profile.graduation}.</p>
                <p className="text-muted">I'm interested in computer science, artificial intelligence and software engineering — and most of all in practical technology: things that run, that people can use, and that come with an honest account of what they can't do yet.</p>
              </div>
            </div>
            <div className="lg:col-span-3 lg:col-start-10" data-fade><Plate /></div>
          </div>
        </ThemeZone>

        <ThemeZone theme={themes.porcelain} className="py-28 md:py-40">
          <div className="wrap">
            <p className="mono mb-12 flex items-center gap-3" data-fade><span className="text-accent">01</span><span className="h-px w-10 bg-current opacity-40" />My journey</p>
            <ol className="relative grid gap-0">
              {profile.journey.map((j, i) => (
                <li key={j.title} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-14">
                  <span className="display t-xl md:col-span-2" style={{ color: "var(--accent)" }} data-fade>{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="display t-lg md:col-span-4"><Mask text={j.title} /></h2>
                  <p className="prose text-[1.1rem] md:col-span-5 md:col-start-8" data-fade>{j.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </ThemeZone>

        <ThemeZone theme={themes.carbon} className="py-28 md:py-40">
          <div className="wrap">
            <p className="mono mb-12 flex items-center gap-3" data-fade><span className="text-accent">02</span><span className="h-px w-10 bg-current opacity-40" />How I think</p>
            <ul className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {profile.howIThink.map((h) => (
                <li key={h.label} className="border-t border-accent pt-6" data-fade>
                  <h3 className="display t-md mb-4">{h.label}</h3>
                  <p className="text-muted">{h.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </ThemeZone>

        <ThemeZone theme={themes.obsidian} className="py-28 md:py-40">
          <div className="wrap">
            <p className="mono mb-12 flex items-center gap-3" data-fade><span className="text-accent">03</span><span className="h-px w-10 bg-current opacity-40" />What interests me</p>
            <ul className="border-t border-line">
              {disciplines.map((d) => {
                const n = forDiscipline(d.id).length;
                return (
                  <li key={d.id} className="grid items-baseline gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-8" data-fade>
                    <h3 className="display t-md md:col-span-5">{d.label}</h3>
                    <p className="text-muted md:col-span-5">{d.line}</p>
                    <p className="mono md:col-span-2 md:text-right"><span className="text-accent">{n}</span> projects</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </ThemeZone>

        <ThemeZone theme={themes.porcelain} className="py-28 md:py-40">
          <div className="wrap">
            <p className="mono mb-4 flex items-center gap-3" data-fade><span className="text-accent">04</span><span className="h-px w-10 bg-current opacity-40" />Beyond programming</p>
            <p className="mono mb-12 text-muted" data-fade>Dashed boxes are waiting for facts I haven't approved yet. I'd rather leave a gap than invent a line.</p>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {profile.beyond.map((b) => (
                <li key={b.label} className={`p-7 ${b.body ? "border border-line" : "border border-dashed border-line"}`} data-fade>
                  <h3 className="display t-md mb-4">{b.label}</h3>
                  {b.body ? <p>{b.body}</p> : <p className="mono text-muted">To be added — awaiting approval.</p>}
                </li>
              ))}
            </ul>
          </div>
        </ThemeZone>

        <ThemeZone theme={themes.obsidian} className="py-28 md:py-44">
          <div className="wrap">
            <p className="mono mb-12 flex items-center gap-3" data-fade><span className="text-accent">05</span><span className="h-px w-10 bg-current opacity-40" />My principles</p>
            <ol>
              {profile.principles.map((p, i) => (
                <li key={p.title} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8">
                  <span className="mono text-accent md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display t-lg md:col-span-7"><Mask text={p.title} /></h3>
                  <p className="text-muted md:col-span-4" data-fade>{p.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10" data-fade><Link to="/work" className="btn btn-primary">See the work behind this <span className="arr">→</span></Link></div>
          </div>
        </ThemeZone>

        <ContactSection />
      </div>
      <Footer />
    </>
  );
}
