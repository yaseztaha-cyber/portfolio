import { useEffect, useRef } from "react";

/** SVG ring that tracks reading progress; also a "back to top" control. Writes straight to the DOM — no re-renders. */
export function ScrollProgress() {
  const ring = useRef<SVGCircleElement>(null);
  const wrap = useRef<HTMLButtonElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const C = 2 * Math.PI * 20;

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - p)));
      if (label.current) label.current.textContent = String(Math.round(p * 100)).padStart(2, "0");
      if (wrap.current) {
        const show = window.scrollY > 320;
        wrap.current.style.opacity = show ? "1" : "0";
        wrap.current.style.pointerEvents = show ? "auto" : "none";
        wrap.current.style.transform = show ? "none" : "translateY(12px)";
      }
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [C]);

  return (
    <button
      ref={wrap} aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className="fixed bottom-5 right-5 z-[90] grid h-14 w-14 place-items-center rounded-full bg-bg/80 opacity-0 transition-[opacity,transform] duration-500 sm:bottom-8 sm:right-8"
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="none" className="stroke-line" strokeWidth="1.5" />
        <circle ref={ring} cx="24" cy="24" r="20" fill="none" className="stroke-accent" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C} strokeLinecap="round" />
      </svg>
      <span ref={label} className="mono !text-[0.62rem]">00</span>
    </button>
  );
}
