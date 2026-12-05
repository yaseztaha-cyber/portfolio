import { maturityOrder, type Maturity } from "@/content/types";

/** Six-stage research maturity track: distinguishes concept from verified result at a glance. */
export function MaturityTrack({ current, compact = false }: { current: Maturity; compact?: boolean }) {
  const idx = maturityOrder.indexOf(current);
  return (
    <ol className="flex items-start gap-0" aria-label={`Research maturity: ${current}`}>
      {maturityOrder.map((m, i) => (
        <li key={m} className="relative flex-1" aria-current={i === idx ? "step" : undefined}>
          <div className="flex items-center">
            <span className={`block h-3 w-3 shrink-0 rounded-full border border-current ${i <= idx ? "bg-accent border-accent" : ""} ${i === idx ? "ring-4 ring-accent/30" : ""}`} />
            {i < maturityOrder.length - 1 && <span className={`h-px flex-1 ${i < idx ? "bg-accent" : "bg-line"}`} />}
          </div>
          {!compact && <span className={`mono mt-3 block pr-2 !text-[0.58rem] sm:!text-[0.64rem] ${i === idx ? "text-fg" : "text-muted"}`}>{m}</span>}
        </li>
      ))}
    </ol>
  );
}
