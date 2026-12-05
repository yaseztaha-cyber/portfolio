import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
  type AnchorHTMLAttributes, type MouseEvent, type ReactNode,
} from "react";
import { gsap, motion, prefersReducedMotion } from "@/motion/gsap";
import { bySlug } from "@/content/projects";
import { research } from "@/content/research";
import { themes } from "@/motion/theme";
import type { Theme } from "@/content/types";

/* Hash routing keeps the build a single static file that works on any host with zero server config. */
const readPath = () => {
  const h = window.location.hash.replace(/^#/, "");
  return h.startsWith("/") ? h.split("?")[0] : "/";
};
const ORDER = ["/", "/work", "/research", "/about", "/contact"];

interface GoOpts { fromEl?: HTMLElement | null; pop?: boolean }
interface Ctx { path: string; go: (to: string, opts?: GoOpts) => void }
const RouterCtx = createContext<Ctx>({ path: "/", go: () => {} });
export const useRouter = () => useContext(RouterCtx);

function destination(path: string): { label: string; sub: string; theme: Theme } {
  const [, a, b] = path.split("/");
  if (a === "work" && b) {
    const p = bySlug(b);
    if (p) return { label: p.name, sub: p.tagline, theme: p.theme };
  }
  if (a === "research" && b) {
    const r = research.find((x) => x.slug === b);
    if (r) return { label: r.name, sub: r.tagline, theme: r.theme };
  }
  const map: Record<string, [string, string]> = {
    "": ["Index", "Yassen Taha Hussainy Elnasher"],
    work: ["Work", "The archive"],
    research: ["Research", "Experiments & evidence"],
    about: ["About", "The human story"],
    contact: ["Contact", "Say hello"],
  };
  const [label, sub] = map[a ?? ""] ?? ["Lost", "Off the map"];
  return { label, sub, theme: themes.obsidian };
}

export function RouterProvider({ children }: { children: (path: string) => ReactNode }) {
  const [path, setPath] = useState(readPath);
  const pathRef = useRef(path);
  const busy = useRef(false);
  const layer = useRef<HTMLDivElement>(null);
  const p1 = useRef<HTMLDivElement>(null);
  const p2 = useRef<HTMLDivElement>(null);
  const labelBox = useRef<HTMLDivElement>(null);
  const [dest, setDest] = useState(() => destination(path));
  const [announce, setAnnounce] = useState("");

  const commit = useCallback((to: string) => {
    pathRef.current = to;
    setPath(to);
    window.scrollTo(0, 0);
  }, []);

  const afterMount = useCallback(() => {
    const main = document.getElementById("main");
    main?.focus({ preventScroll: true });
    setAnnounce(`${document.title}`);
  }, []);

  const go = useCallback(
    async (target: string, opts: GoOpts = {}) => {
      const to = target.startsWith("/") ? target : "/" + target;
      if (busy.current) return;
      if (to === pathRef.current) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        return;
      }
      busy.current = true;
      const from = pathRef.current;
      const d = destination(to);
      setDest(d);
      const push = () => !opts.pop && window.history.pushState(null, "", "#" + to);

      if (prefersReducedMotion()) {
        push(); commit(to);
        requestAnimationFrame(() => { afterMount(); busy.current = false; });
        return;
      }

      const wait = (tl: gsap.core.Timeline) => new Promise<void>((r) => tl.eventCallback("onComplete", () => r()));
      const raf = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
      const L = layer.current!;
      const fi = ORDER.indexOf(from), ti = ORDER.indexOf(to);
      const dir = opts.pop ? -1 : fi >= 0 && ti >= 0 ? (ti >= fi ? 1 : -1) : 1;

      /* — Shared-element path: the preview itself expands into the case-study cover — */
      if (opts.fromEl && opts.fromEl.isConnected) {
        const r = opts.fromEl.getBoundingClientRect();
        const wrap = document.createElement("div");
        Object.assign(wrap.style, {
          position: "fixed", zIndex: "300", left: r.left + "px", top: r.top + "px",
          width: r.width + "px", height: r.height + "px", overflow: "hidden", background: d.theme.bg, willChange: "left,top,width,height",
        });
        const clone = opts.fromEl.cloneNode(true) as HTMLElement;
        Object.assign(clone.style, { width: "100%", height: "100%", objectFit: "cover", display: "block", maxWidth: "none", transform: "none" });
        clone.removeAttribute("data-flip");
        wrap.appendChild(clone);
        document.body.appendChild(wrap);
        const tl = gsap.timeline();
        tl.to(wrap, { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight, duration: 0.95, ease: motion.ease.inOut });
        await wait(tl);
        push(); commit(to);
        await raf(); await raf();
        afterMount();
        await new Promise<void>((r) => gsap.to(wrap, { opacity: 0, duration: 0.7, delay: 0.25, ease: "power2.out", onComplete: () => r() }));
        wrap.remove();
        busy.current = false;
        return;
      }

      /* — Colour-curtain path: two panels in the destination's colours, label rides the curtain — */
      const A = p1.current!, B = p2.current!, lab = labelBox.current!;
      const startIn = dir > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";
      const endOut = dir > 0 ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)";
      gsap.set(L, { display: "block" });
      gsap.set([A, B], { clipPath: startIn });
      gsap.set(lab.querySelectorAll("[data-l]"), { yPercent: 115 });
      const tlIn = gsap.timeline();
      tlIn
        .to(A, { clipPath: "inset(0% 0% 0% 0%)", duration: motion.dur.curtain, ease: motion.ease.curtain }, 0)
        .to(B, { clipPath: "inset(0% 0% 0% 0%)", duration: motion.dur.curtain, ease: motion.ease.curtain }, 0.11)
        .to(lab.querySelectorAll("[data-l]"), { yPercent: 0, duration: 0.8, ease: motion.ease.out, stagger: 0.05 }, 0.45);
      await wait(tlIn);
      push(); commit(to);
      await raf(); await raf();
      afterMount();
      const tlOut = gsap.timeline();
      tlOut
        .to(lab.querySelectorAll("[data-l]"), { yPercent: -115, duration: 0.5, ease: "power3.in", stagger: 0.03 }, 0.15)
        .to(B, { clipPath: endOut, duration: motion.dur.curtain, ease: motion.ease.curtain }, 0.3)
        .to(A, { clipPath: endOut, duration: motion.dur.curtain, ease: motion.ease.curtain }, 0.41);
      await wait(tlOut);
      gsap.set(L, { display: "none" });
      busy.current = false;
    },
    [commit, afterMount],
  );

  useEffect(() => {
    const onPop = () => {
      const p = readPath();
      if (p !== pathRef.current) {
        busy.current = false;
        go(p, { pop: true });
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [go]);

  const value = useMemo(() => ({ path, go }), [path, go]);

  return (
    <RouterCtx.Provider value={value}>
      {children(path)}
      <div ref={layer} aria-hidden="true" className="fixed inset-0 z-[250] hidden pointer-events-none" style={{ display: "none" }}>
        <div ref={p1} className="absolute inset-0" style={{ background: dest.theme.accent }} />
        <div ref={p2} className="absolute inset-0 flex flex-col justify-end p-[var(--gutter)]" style={{ background: dest.theme.bg, color: dest.theme.fg }}>
          <div ref={labelBox}>
            <p className="mono mb-4 overflow-hidden"><span data-l className="inline-block">{dest.sub}</span></p>
            <p className="display t-xl overflow-hidden pb-[0.12em]"><span data-l className="inline-block">{dest.label}</span></p>
          </div>
        </div>
      </div>
      <div role="status" aria-live="polite" className="sr-only">{announce}</div>
    </RouterCtx.Provider>
  );
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  /** true = expand the first [data-flip] inside; function = provide the source element */
  flip?: boolean | (() => HTMLElement | null);
};
export function Link({ to, flip, onClick, children, ...rest }: LinkProps) {
  const { go } = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    let fromEl: HTMLElement | null = null;
    if (typeof flip === "function") fromEl = flip();
    else if (flip) fromEl = e.currentTarget.querySelector<HTMLElement>("[data-flip]");
    go(to, { fromEl });
  };
  return (
    <a href={"#" + to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
