import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Motion tokens — keep every duration and curve here so the whole site moves with one voice. */
export const motion = {
  ease: { out: "expo.out", inOut: "expo.inOut", soft: "power3.out", curtain: "power4.inOut" },
  dur: { fast: 0.35, base: 0.7, slow: 1.1, curtain: 0.75 },
  stagger: { words: 0.045, chars: 0.018, list: 0.08 },
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isFinePointer = () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
export const isDesktopMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches && !prefersReducedMotion();

export { gsap, ScrollTrigger };
