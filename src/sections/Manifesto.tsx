import { useLayoutEffect, useRef } from "react";
import { profile, disciplines } from "@/content/profile";
import { projects } from "@/content/projects";
import { themes, ThemeZone } from "@/motion/theme";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/motion/gsap";
import { useMotion } from "@/motion/useMotion";

export function Manifesto() {
  const root = useMotion<HTMLElement>([]);
  const p = useRef<HTMLParagraphElement>(null);

  /* scroll-linked word illumination: reading pace controls the light, nothing is pinned */
  useLayoutEffect(() => {
    if (!p.current || prefersReducedMotion()) return;
    const words = p.current.querySelectorAll("span[data-w]");
    const tween = gsap.fromTo(words, { opacity: 0.16 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: p.current, start: "top 78%", end: "bottom 50%", scrub: true } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); ScrollTrigger.refresh(); };
  }, []);

  const built = projects.filter((x) => x.kind === "project" && x.repo).length;
  const stats = [
    [String(built), "repositories with public documentation"],
    [String(disciplines.length), "engineering disciplines explored"],
    [profile.graduation, `expected graduation · ${profile.grade}`],
  ];

  return (
    <ThemeZone theme={themes.obsidian} as="section" className="relative py-28 md:py-44" id="intro">
      <div ref={root as React.RefObject<HTMLDivElement>} className="wrap">
        <p className="mono mb-10 flex items-center gap-3" data-fade><span className="text-accent">02</span><span className="h-px w-10 bg-current opacity-40" />Who I am</p>
        <p ref={p} className="display t-lg max-w-[24ch] md:max-w-[30ch]">
          {profile.manifesto.split(" ").map((w, i) => <span key={i} data-w="" style={{ willChange: "opacity" }}>{w} </span>)}
        </p>
        <dl className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          {stats.map(([n, l]) => (
            <div key={l} data-fade>
              <dt className="display t-xl text-accent">{n}</dt>
              <dd className="mono mt-3 max-w-[26ch] text-muted">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </ThemeZone>
  );
}
