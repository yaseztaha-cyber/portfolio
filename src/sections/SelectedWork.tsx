import { useLayoutEffect, useRef } from "react";
import { Link } from "@/app/router";
import { StatusBadge } from "@/components/Bits";
import { Mask } from "@/components/Mask";
import { featured, projectPath } from "@/content/projects";
import { ProjectVisual } from "@/graphics/ProjectVisual";
import { themeVars } from "@/lib/themeVars";
import { gsap, ScrollTrigger } from "@/motion/gsap";
import { themes, ThemeZone } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";

const widths = [60, 46, 54, 48, 58, 46, 54]; // vw — deliberately uneven rhythm

export function SelectedWork() {
  const root = useMotion<HTMLElement>([]);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  /* Desktop: a pinned horizontal story. Mobile / reduced motion: an ordinary vertical sequence. */
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const dist = () => Math.max(0, t.scrollWidth - window.innerWidth + 0);
      gsap.to(t, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { id: "work", trigger: pin.current, pin: true, scrub: 0.7, start: "top top", end: () => "+=" + dist(), invalidateOnRefresh: true, anticipatePin: 1 },
      });
    });
    return () => mm.revert();
  }, []);

  /* keyboard users: bring a focused panel into view by moving the pinned scroll position */
  const onFocus = (el: HTMLElement) => {
    const st = ScrollTrigger.getById("work");
    const t = track.current;
    if (!st || !t) return;
    const dist = t.scrollWidth - window.innerWidth;
    const x = Math.min(dist, Math.max(0, el.offsetLeft - 80));
    window.scrollTo({ top: st.start + (x / Math.max(1, dist)) * (st.end - st.start) });
  };

  return (
    <ThemeZone theme={themes.porcelain} as="section" id="work" className="relative" aria-label="Selected work">
      <div ref={root as React.RefObject<HTMLDivElement>}>
        <div ref={pin} className="flex min-h-screen flex-col justify-center overflow-hidden py-24 lg:h-screen lg:py-0 lg:pt-20" style={{ overflowX: "clip" }}>
          <div className="wrap mb-8 flex items-end justify-between gap-6 lg:mb-6">
            <div>
              <p className="mono mb-4 flex items-center gap-3" data-fade><span className="text-accent">03</span><span className="h-px w-10 bg-current opacity-40" />Selected work</p>
              <h2 className="display t-lg"><Mask text="Seven systems, *each with a story.*" /></h2>
            </div>
            <Link to="/work" className="btn hidden sm:inline-flex">Full archive <span className="arr">→</span></Link>
          </div>

          <div ref={track} className="flex flex-col gap-6 px-[var(--gutter)] lg:h-[62vh] lg:w-max lg:flex-row lg:gap-8 lg:pr-[10vw]">
            {featured.map((p, i) => {
              const flipTop = i % 2 === 1;
              return (
                <Link
                  key={p.slug} to={projectPath(p)} flip
                  onFocus={(e) => onFocus(e.currentTarget)}
                  className={`group relative flex shrink-0 flex-col overflow-hidden lg:h-full lg:w-[var(--pw)] ${flipTop ? "lg:flex-col-reverse" : ""}`}
                  style={{ ...themeVars(p.theme), ["--pw" as string]: `${widths[i % widths.length]}vw` }}
                  aria-label={`${p.name} — ${p.tagline}. ${p.status}. Open case study.`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-0 lg:flex-[1.35]">
                    <ProjectVisual project={p} className="transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.04]" />
                    {!p.images.length && (
                      <span className="display t-xl absolute bottom-2 left-4 right-4 leading-[0.85]" style={{ color: p.theme.fg, mixBlendMode: "normal", textShadow: `0 0 40px ${p.theme.bg}` }}>{p.name}</span>
                    )}
                    <span className="mono absolute left-4 top-4 bg-bg px-2 py-1 text-fg">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex flex-col justify-between gap-5 p-5 lg:flex-1 lg:p-7">
                    <div>
                      <h3 className="display t-md">{p.name} <span className="text-accent transition-transform duration-500 group-hover:translate-x-2 inline-block">→</span></h3>
                      <p className="mt-3 max-w-[48ch] text-[0.98rem] opacity-80">{p.purpose}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="mono opacity-70">{p.category}</span>
                      <StatusBadge status={p.status} confirmed={p.statusConfirmed} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </ThemeZone>
  );
}
