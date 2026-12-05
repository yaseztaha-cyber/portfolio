import type { ElementType } from "react";

/**
 * Masked text. Words (or characters) sit in overflow-hidden wrappers so they can rise into view.
 * Use *asterisks* for italic accent words. The full text stays available to screen readers.
 * auto = animated by useMotion on scroll; set auto={false} when a custom timeline drives it.
 */
export function Mask({
  text, as: Tag = "span", className = "", chars = false, auto = true, delay,
}: { text: string; as?: ElementType; className?: string; chars?: boolean; auto?: boolean; delay?: number }) {
  const plain = text.replace(/\*/g, "");
  const segments = text.split("*");
  let k = 0;
  return (
    <Tag className={className} data-mask={auto ? "" : undefined} data-delay={delay}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {segments.map((seg, si) =>
          seg.split(" ").filter(Boolean).map((word, wi, arr) => {
            const em = si % 2 === 1;
            const cls = `mw ${em ? "italic-accent" : ""}`;
            const key = k++;
            const tail = wi < arr.length - 1 || si < segments.length - 1 || true ? " " : "";
            if (chars) {
              return (
                <span key={key}>
                  <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                    {word.split("").map((c, ci) => (
                      <span key={ci} className={cls} data-char="">
                        <span>{c}</span>
                      </span>
                    ))}
                  </span>
                  {tail}
                </span>
              );
            }
            return (
              <span key={key}>
                <span className={cls}>
                  <span>{word}</span>
                </span>
                {tail}
              </span>
            );
          }),
        )}
      </span>
    </Tag>
  );
}
