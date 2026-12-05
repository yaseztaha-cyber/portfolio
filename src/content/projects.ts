import type { Project, Status, Category, DisciplineId } from "./types";
import { core } from "./projects/core";
import { more } from "./projects/more";

/** All archive entries. Edit the files in ./projects/ — never the UI. */
export const projects: Project[] = [...core, ...more].sort((a, b) => a.rank - b.rank);

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const projectPath = (p: Project) => (p.kind === "research" ? `/research/${p.slug}` : `/work/${p.slug}`);

export const categories: Category[] = [
  "AI & Research", "Environment & Monitoring", "Education Tools", "Platforms & Automation",
  "Productivity & Management", "Mobile & Games", "Data Science", "Physical STEM",
];
export const statuses: Status[] = [
  "Completed", "Completed — actively improving", "In development", "In progress", "Paused", "Concept only", "Needs confirmation",
];

export const featuredSlugs = ["echoes", "pern-environmental-platform", "researchforge", "openclip", "sea-sentry-ai", "ocuscan", "life-os"];
export const featured = featuredSlugs.map((s) => bySlug(s)!).filter(Boolean);

export const building = projects.filter((p) => ["In development", "In progress"].includes(p.status));
export const forDiscipline = (id: DisciplineId) => projects.filter((p) => p.disciplines.includes(id));
export const nextOf = (slug: string) => {
  const list = projects.filter((p) => p.kind === "project");
  const i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
};
