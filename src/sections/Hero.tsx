import { useLayoutEffect, useRef, useCallback } from "react";
import { Link } from "@/app/router";
import { HeroShader } from "@/graphics/HeroShader";
import { Mask } from "@/components/Mask";
import { profile } from "@/content/profile";
import { themes, ThemeZone } from "@/motion/theme";
import { gsap, motion, prefersReducedMotion } from "@/motion/gsap";
import { useMotion } from "@/motion/useMotion";

export function Hero() {
  const root = useMotion<HTMLElement>([]);
  const readout = useRef<HTMLSpanElement>(null);
  const onCoords = useCallback((x: number, y: number) => {
    if (readout.current) readout.current.textContent = `X ${x.toFixed(3)}  Y ${y.toFixed(3)}  H ${(Math.sin(x * 9) * Math.cos(y * 7) * 0.5).toFixed(2)}`;
  }, []);

  /* choreographed entrance: name rises char by char, headline follows, UI fades in last */
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.set("[data-hero-in]", { opacity: 0, y: 24 });
      gsap.set("[data-hero] .mw > span", { yPercent: 115 });
      gsap.timeline({ delay: 0.25 })
        .to("[data-hero-name] .mw > span", { yPercent: 0, duration: 1.5, ease: motion.ease.out, stagger: motion.stagger.chars }, 0)
        .to("[data-hero-head] .mw > span", { yPercent: 0, duration: 1.2, ease: motion.ease.out, stagger: 0.06 }, 0.55)
        .to("[data-hero-in]", { opacity: 1, y: 0, duration: 1, ease: motion.ease.soft, stagger: 0.12 }, 1.0);
    }, el);
    return () => ctx.revert();
  }, [root]);

  return (
    <ThemeZone theme={themes.obsidian} as="section" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-name">
      <div ref={root as React.RefObject<HTMLDivElement>} className="contents" data-hero>
        <HeroShader onCoords={onCoords} />

        {/* technical coordinate frame */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {[25, 50, 75].map((x) => <line key={x} x1={x} x2={x} y1="0" y2="100" stroke="currentColor" strokeOpacity=".07" strokeWidth=".1" vectorEffect="non-scaling-stroke" data-draw />)}
          <line x1="0" x2="100" y1="50" y2="50" stroke="currentColor" strokeOpacity=".07" strokeWidth=".1" vectorEffect="non-scaling-stroke" data-draw />
        </svg>

        <div className="wrap relative z-10 flex flex-1 flex-col pb-5 pt-20 sm:pt-24">
          <div className="flex items-start justify-between gap-6" data-hero-in>
            <p className="mono text-muted"><span className="text-accent">●</span> Field · cursor<br /><span ref={readout} className="inline-block min-w-[24ch]">X 0.620  Y 0.500  H 0.00</span></p>
            <p className="mono vertical hidden text-muted md:block">{profile.role}</p>
          </div>

          <div className="mt-auto pt-6">
            <div className="mb-6 grid items-end gap-8 md:mb-7 md:grid-cols-12">
              <p data-hero-head className="display t-lg max-w-[12ch] md:col-span-7 md:max-w-none">
                <Mask text={profile.headline.join(" ").replace("working systems.", "*working systems.*")} auto={false} />
              </p>
              <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
                <p className="max-w-[54ch] text-[0.98rem] leading-relaxed text-fg/85" data-hero-in>{profile.heroIntro}</p>
                <div className="mt-5 flex flex-wrap gap-3" data-hero-in>
                  <Link to="/work" className="btn btn-primary">Explore the work <span className="arr">→</span></Link>
                  <Link to="/about" className="btn">About me</Link>
                </div>
              </div>
            </div>

            <h1 id="hero-name" data-hero-name className="display leading-[0.86] tracking-[-0.035em]" style={{ fontSize: "clamp(2.6rem, min(9.4vw, 13vh), 12.5rem)" }}>
              <Mask text={profile.nameLines[0]} chars auto={false} className="block" />
              <Mask text={profile.nameLines[1]} chars auto={false} className="block" />
            </h1>

            <div className="mono mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-4 text-muted" data-hero-in>
              <span className="text-fg">{profile.role}</span>
              <span>{profile.grade} · {profile.school} · Class of {profile.graduation}</span>
              <span className="flex items-center gap-3">Scroll <span className="relative block h-px w-14 overflow-hidden bg-line"><span className="absolute inset-y-0 left-0 w-1/2 animate-[marquee_2.2s_var(--ease-in-out)_infinite] bg-accent" style={{ animationName: "heroScroll" }} /></span></span>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes heroScroll{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}`}</style>
    </ThemeZone>
  );
}
