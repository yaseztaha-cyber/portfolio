import { useState } from "react";
import { Mask } from "@/components/Mask";
import { ExternalIcon } from "@/components/Bits";
import { Mark } from "@/components/Nav";
import { Link } from "@/app/router";
import { profile } from "@/content/profile";
import { themes, ThemeZone } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";

const starter = `Hello ${profile.firstName},\n\nI came across your portfolio and wanted to reach out about…\n\n`;

export function ContactSection({ full = false }: { full?: boolean }) {
  const root = useMotion<HTMLElement>([]);
  const [msg, setMsg] = useState(starter);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(msg);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 4000);
  };

  const rows = [
    { k: "LinkedIn", v: "yassen-elnasher-560710418", href: profile.links.linkedin },
    { k: "GitHub", v: "yaseztaha-cyber", href: profile.links.github },
    profile.email ? { k: "Email", v: profile.email, href: `mailto:${profile.email}` } : { k: "Email", v: "Address to be added once approved", href: null },
  ];

  return (
    <ThemeZone theme={themes.chartreuse} as="section" id="contact" className={`relative overflow-hidden ${full ? "min-h-screen pt-40" : ""} py-28 md:py-44`}>
      <div ref={root as React.RefObject<HTMLDivElement>} className="wrap relative">
        <p className="mono mb-8 flex items-center gap-3" data-fade><span>09</span><span className="h-px w-10 bg-current opacity-40" />Contact</p>
        <h2 className="display t-mega leading-[0.84]"><Mask text="Say *hello.*" /></h2>
        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5" data-fade>
            <p className="lede">If you're reading this for admissions, a scholarship, a research programme, or you have a build you'd like a student's honest second pair of eyes on — I'd like to hear from you.</p>
            <ul className="mt-10 border-t border-black/25">
              {rows.map((r) => (
                <li key={r.k} className="border-b border-black/25">
                  {r.href ? (
                    <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-5">
                      <span className="mono">{r.k}</span>
                      <span className="display t-sm flex items-center gap-3 break-all transition-transform duration-500 group-hover:-translate-x-1">{r.v} <ExternalIcon /></span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-between gap-4 py-5 opacity-60">
                      <span className="mono">{r.k}</span><span className="mono text-right">{r.v}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-fade>
            <label htmlFor="starter" className="mono mb-3 block">Draft a first message</label>
            <textarea id="starter" value={msg} onChange={(e) => setMsg(e.target.value)} rows={8} className="w-full resize-y border border-black/40 bg-transparent p-5 font-[var(--font-sans)] text-[1.02rem] leading-relaxed placeholder:text-black/50 focus:border-black" />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button className="btn btn-primary" onClick={copy}>Copy message <span className="arr">→</span></button>
              <a className="btn" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">Open LinkedIn <ExternalIcon /></a>
              {profile.email && <a className="btn" href={`mailto:${profile.email}?body=${encodeURIComponent(msg)}`}>Send by email</a>}
            </div>
            <p role="status" aria-live="polite" className="mono mt-4 min-h-[1.5em]">
              {state === "copied" && "Copied — paste it into a LinkedIn message."}
              {state === "failed" && "Couldn't access the clipboard. Select the text and copy it manually."}
              {state === "idle" && "No server involved: your draft stays in your browser."}
            </p>
          </div>
        </div>
      </div>
    </ThemeZone>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="wrap grid gap-8 py-10 md:grid-cols-12 md:items-end">
        <div className="flex items-center gap-4 md:col-span-6">
          <Mark className="h-9 w-9" />
          <div>
            <p className="display t-sm">{profile.name}</p>
            <p className="mono text-muted">{profile.role} · {profile.school}</p>
          </div>
        </div>
        <nav aria-label="Footer" className="mono flex flex-wrap gap-x-6 gap-y-2 md:col-span-6 md:justify-end">
          <Link to="/work" className="ulink">Work</Link>
          <Link to="/research" className="ulink">Research</Link>
          <Link to="/about" className="ulink">About</Link>
          <a className="ulink" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="ulink" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
        <p className="mono text-muted md:col-span-12">
          © {new Date().getFullYear()} {profile.name}. Screenshots are of my own projects; ECHOES mission imagery belongs to its credited sources. Status labels marked * are inferred from repository READMEs.
        </p>
      </div>
    </footer>
  );
}
