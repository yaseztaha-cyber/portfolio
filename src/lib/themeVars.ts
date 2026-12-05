import type { CSSProperties } from "react";
import type { Theme } from "@/content/types";

/** Scope a project's colour environment to a single element (cards, panels) without touching the global theme. */
export const themeVars = (t: Theme): CSSProperties =>
  ({ "--bg": t.bg, "--fg": t.fg, "--accent": t.accent, "--accent2": t.accent2, "--on-accent": t.onAccent, background: t.bg, color: t.fg }) as CSSProperties;
