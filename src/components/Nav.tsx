import { useEffect, useRef, useState } from "react";
import { Link, useRouter } from "@/app/router";
import { profile } from "@/content/profile";
import { gsap, prefersReducedMotion } from "@/motion/gsap";

const links = [
  { to: "/work", label: "Work" },
  { to: "/research", label: "Research" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M10 48C17 20 33 12 54 17M10 38C19 21 34 19 54 26M10 58C19 30 36 28 54 35" stroke="currentColor" strokeWidth="3" />
      <circle cx="54" cy="17" r="4.5" className="fill-accent2" />
    </svg>
  );
}

export function Nav() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY, ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (Math.abs(y - last) > 8) { setHidden(y > last && y > 240); last = y; }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setHidden(false); }, [path]);

  /* menu: staggered entrance, focus trap, Escape, scroll lock */
  useEffect(() => {
    if (!open) return;
    const el = menuRef.current!;
    document.body.style.overflow = "hidden";
    const items = el.querySelectorAll<HTMLElement>("a,button");
    items[0]?.focus();
    if (!prefersReducedMotion()) {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(el.querySelectorAll("[data-m]"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, delay: 0.25 });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
      if (e.key === "Tab") {
        const f = [...el.querySelectorAll<HTMLElement>("a,button")];
        const first = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const active = (to: string) => path === to || path.startsWith(to + "/");

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[100] transition-transform duration-500"
        style={{ transform: hidden && !open ? "translateY(-110%)" : "none", background: scrolled ? "color-mix(in oklab, var(--bg) 82%, transparent)" : "transparent" }}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Link to="/" className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
            <Mark className="h-7 w-7 transition-transform duration-700 group-hover:rotate-[-18deg]" />
            <span className="mono !text-[0.62rem] sm:!text-[0.7rem] !tracking-[0.1em]">{profile.name}</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <Link key={l.to} to={l.to} aria-current={active(l.to) ? "page" : undefined} className="mono group relative py-2">
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
              </Link>
            ))}
          </nav>
          <button ref={btnRef} className="mono flex min-h-11 items-center gap-3 md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
            Menu <span className="block h-px w-6 bg-current" />
          </button>
        </div>
      </header>

      {open && (
        <div id="menu" ref={menuRef} role="dialog" aria-modal="true" aria-label="Site menu" className="fixed inset-0 z-[200] flex flex-col bg-bg px-[var(--gutter)] pb-10 pt-5">
          <div className="flex h-[3.5rem] items-center justify-between">
            <span className="mono">Index</span>
            <button className="mono min-h-11" onClick={() => { setOpen(false); btnRef.current?.focus(); }}>Close ✕</button>
          </div>
          <ul className="mt-10 flex flex-1 flex-col justify-center gap-1">
            {[{ to: "/", label: "Index" }, ...links].map((l, i) => (
              <li key={l.to} className="overflow-hidden">
                <Link to={l.to} data-m className="display t-xl flex items-baseline gap-4 py-1" aria-current={path === l.to ? "page" : undefined}>
                  <span className="mono !text-[0.65rem] text-muted">0{i + 1}</span>{l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mono flex flex-col gap-2 text-muted">
            <span>{profile.role}</span>
            <span>{profile.school} · Class of {profile.graduation}</span>
          </div>
        </div>
      )}
    </>
  );
}
