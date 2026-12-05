import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import type { Theme } from "@/content/types";

/** Named global colour environments. Project themes live in content. */
export const themes: Record<string, Theme> = {
  obsidian: { bg: "#0B0D0C", fg: "#F4F1E9", accent: "#D7FF47", accent2: "#FF713C", onAccent: "#0B0D0C", mode: "dark" },
  carbon: { bg: "#191C19", fg: "#F4F1E9", accent: "#D7FF47", accent2: "#FF713C", onAccent: "#0B0D0C", mode: "dark" },
  porcelain: { bg: "#F4F1E9", fg: "#0B0D0C", accent: "#E83A28", accent2: "#B77B50", onAccent: "#F4F1E9", mode: "light" },
  molten: { bg: "#FF713C", fg: "#0B0D0C", accent: "#0B0D0C", accent2: "#F4F1E9", onAccent: "#FF713C", mode: "dark" },
  chartreuse: { bg: "#D7FF47", fg: "#0B0D0C", accent: "#0B0D0C", accent2: "#E83A28", onAccent: "#D7FF47", mode: "light" },
};

export function applyTheme(t: Theme) {
  const s = document.documentElement.style;
  s.setProperty("--bg", t.bg);
  s.setProperty("--fg", t.fg);
  s.setProperty("--accent", t.accent);
  s.setProperty("--accent2", t.accent2);
  s.setProperty("--on-accent", t.onAccent);
  document.documentElement.style.colorScheme = t.mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.bg);
}

/** Switch the page environment as this section crosses the middle of the viewport. */
export function ThemeZone({
  theme, as: Tag = "section", className, children, id, ...rest
}: { theme: Theme; as?: ElementType; className?: string; children: ReactNode; id?: string; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && applyTheme(theme)),
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [theme]);
  return (
    <Tag ref={ref} className={className} id={id} {...rest}>
      {children}
    </Tag>
  );
}

export function usePageTheme(theme: Theme) {
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);
}
