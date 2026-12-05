import { useLayoutEffect, useRef, type DependencyList } from "react";
import { gsap, ScrollTrigger, motion, prefersReducedMotion } from "./gsap";

/**
 * Declarative scroll choreography. Mark up elements, call useMotion(ref):
 *   [data-mask]            text built by <Mask/> — words rise out of a mask
 *   [data-fade]            fade + lift (batched). data-delay="0.2"
 *   [data-clip]            image / panel reveals with a clip-path + inner scale
 *   [data-parallax="0.2"]  transform-only parallax, scrubbed
 *   [data-draw]            SVG stroke draw. data-draw="scrub" ties it to scroll
 * Reduced motion: nothing is hidden and nothing moves.
 */
export function useMotion<T extends HTMLElement>(deps: DependencyList = [], extra?: (root: T) => void) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>("[data-mask]").forEach((el) => {
        const words = el.querySelectorAll(".mw > span");
        gsap.set(words, { yPercent: 112 });
        ScrollTrigger.create({
          trigger: el, start: "top 90%", once: true,
          onEnter: () => gsap.to(words, { yPercent: 0, duration: motion.dur.slow, ease: motion.ease.out, stagger: motion.stagger.words, delay: Number(el.dataset.delay ?? 0) }),
        });
      });

      const fades = Array.from(root.querySelectorAll<HTMLElement>("[data-fade]"));
      if (fades.length) {
        gsap.set(fades, { opacity: 0, y: 32 });
        ScrollTrigger.batch(fades, {
          start: "top 92%", once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: motion.dur.slow, ease: motion.ease.soft, stagger: 0.09, delay: (i) => Number((batch[i] as HTMLElement).dataset.delay ?? 0) }),
        });
      }

      root.querySelectorAll<HTMLElement>("[data-clip]").forEach((el) => {
        const inner = el.firstElementChild;
        gsap.set(el, { clipPath: "inset(14% 10% 14% 10%)" });
        if (inner) gsap.set(inner, { scale: 1.3 });
        ScrollTrigger.create({
          trigger: el, start: "top 88%", once: true,
          onEnter: () => {
            gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: motion.ease.out });
            if (inner) gsap.to(inner, { scale: 1, duration: 1.8, ease: motion.ease.out });
          },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax) || 0.15;
        gsap.fromTo(el, { yPercent: -amt * 100 }, {
          yPercent: amt * 100, ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      root.querySelectorAll<SVGGeometryElement>("[data-draw]").forEach((el) => {
        const len = el.getTotalLength?.() ?? 0;
        if (!len) return;
        const scrub = (el as unknown as HTMLElement).dataset?.draw === "scrub" || el.getAttribute("data-draw") === "scrub";
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(el, {
          strokeDashoffset: 0, ease: scrub ? "none" : motion.ease.inOut, duration: 2,
          scrollTrigger: scrub
            ? { trigger: el.closest("svg") ?? el, start: "top 80%", end: "bottom 35%", scrub: true }
            : { trigger: el.closest("svg") ?? el, start: "top 85%", once: true },
        });
      });

      extra?.(root);
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 400);
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
