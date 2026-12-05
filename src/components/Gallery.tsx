import { useCallback, useEffect, useRef, useState } from "react";
import { images } from "@/content/assets";
import type { ImageKey } from "@/content/types";

/** Responsive gallery with an accessible lightbox (dialog, focus trap, focus return, Esc / ← →). */
export function Gallery({ items }: { items: { key: ImageKey; caption?: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    document.body.style.overflow = "hidden";
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    (first ?? dialog).focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
        return;
      }
      if (e.key === "Tab" && focusables.length > 0) {
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (active === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-12 md:gap-6">
        {items.map((it, i) => {
          const im = images[it.key];
          const portrait = im.h > im.w;
          const span = i === 0 ? "md:col-span-8" : portrait ? "md:col-span-3" : "md:col-span-4";
          return (
            <li key={it.key} className={span}>
              <button
                data-clip
                className="group relative block w-full overflow-hidden border border-line"
                style={{ aspectRatio: portrait ? "9/16" : i === 0 ? "16/10" : "16/10", maxHeight: portrait ? "34rem" : undefined }}
                onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
                aria-label={`Enlarge image: ${it.caption ?? im.alt}`}
              >
                <img src={im.src} alt={im.alt} width={im.w} height={im.h} loading="lazy" decoding="async" className={`h-full w-full object-cover ${portrait ? "object-top" : ""} transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.03]`} />
                <span className="mono absolute bottom-3 left-3 bg-bg px-2 py-1 text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Enlarge ↗</span>
              </button>
              {it.caption && <p className="mono mt-3 text-muted">{String(i + 1).padStart(2, "0")} — {it.caption}</p>}
            </li>
          );
        })}
      </ul>

      {open !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          tabIndex={-1}
          className="fixed inset-0 z-[220] flex flex-col items-center justify-center gap-5 bg-black/92 p-4 sm:p-10"
          style={{ background: "rgba(5,6,5,.94)" }}
          onClick={close}
        >
          <img src={images[items[open].key].src} alt={images[items[open].key].alt} className="max-h-[78vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <p className="mono max-w-[70ch] text-center text-white/80" onClick={(e) => e.stopPropagation()}>{items[open].caption ?? images[items[open].key].alt}</p>
          <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
            <button className="chip text-white" onClick={() => step(-1)} aria-label="Previous image">←</button>
            <span className="mono grid place-items-center px-3 text-white/70">{open + 1} / {items.length}</span>
            <button className="chip text-white" onClick={() => step(1)} aria-label="Next image">→</button>
            <button className="chip text-white" onClick={close}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
