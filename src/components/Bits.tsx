import { useState, type ReactNode } from "react";
import { Mask } from "./Mask";
import type { Status } from "@/content/types";

const dot: Record<Status, string> = {
  Completed: "#6FDC8C",
  "Completed — actively improving": "#D7FF47",
  "In development": "#FFB347",
  "In progress": "#FF713C",
  Paused: "#BFC4C0",
  "Concept only": "transparent",
  "Needs confirmation": "transparent",
};

export function StatusBadge({ status, confirmed = true, className = "" }: { status: Status; confirmed?: boolean; className?: string }) {
  const live = status === "In development" || status === "In progress";
  return (
    <span className={`mono inline-flex items-center gap-2 ${className}`} title={confirmed ? status : `${status} — inferred from the README; to be confirmed`}>
      <span
        aria-hidden="true"
        className={`inline-block h-2.5 w-2.5 rounded-full border border-current ${live ? "pulse-dot" : ""}`}
        style={{ background: dot[status], borderStyle: status === "Needs confirmation" ? "dashed" : "solid" }}
      />
      {status}
      {!confirmed && <span aria-label="status to be confirmed" className="opacity-60">*</span>}
    </span>
  );
}

export function SectionHead({ index, eyebrow, title, children, className = "" }: { index: string; eyebrow: string; title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`mb-12 grid gap-6 md:mb-20 md:grid-cols-12 ${className}`}>
      <div className="md:col-span-3" data-fade>
        <p className="mono flex items-center gap-3"><span className="text-accent">{index}</span><span className="h-px w-10 bg-current opacity-40" />{eyebrow}</p>
      </div>
      <div className="md:col-span-9">
        <h2 className="display t-lg"><Mask text={title} /></h2>
        {children && <div className="mt-6" data-fade>{children}</div>}
      </div>
    </div>
  );
}

export function Accordion({ title, children, defaultOpen = false, index }: { title: string; children: ReactNode; defaultOpen?: boolean; index?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = `acc-${title.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className="border-t border-line">
      <h3>
        <button className="group flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="flex items-baseline gap-5">
            {index && <span className="mono text-muted">{index}</span>}
            <span className="display t-sm !text-[clamp(1.4rem,2.4vw,2.2rem)]">{title}</span>
          </span>
          <span aria-hidden="true" className="relative block h-5 w-5 shrink-0">
            <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
            <span className="absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-500" style={{ transform: open ? "scaleY(0)" : "none" }} />
          </span>
        </button>
      </h3>
      <div id={id} role="region" className="acc-body" data-open={open}>
        <div><div className="prose pb-8 pr-8 text-muted">{children}</div></div>
      </div>
    </div>
  );
}

export function ExternalIcon() {
  return (
    <svg viewBox="0 0 12 12" className="inline h-3 w-3" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 9l6-6M4 3h5v5" />
    </svg>
  );
}
