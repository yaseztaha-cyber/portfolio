/** Content schema. Edit data in /src/content/*.ts — UI components never contain project copy. */

export type Status =
  | "Completed"
  | "Completed — actively improving"
  | "In development"
  | "In progress"
  | "Paused"
  | "Concept only"
  | "Needs confirmation";

export type Category =
  | "AI & Research"
  | "Environment & Monitoring"
  | "Education Tools"
  | "Platforms & Automation"
  | "Productivity & Management"
  | "Mobile & Games"
  | "Data Science"
  | "Physical STEM";

export type DisciplineId = "ai" | "software" | "fullstack" | "research" | "hci" | "interactive" | "environment";

export type ImageKey =
  | "echoesSolar" | "echoesLanding" | "echoesOpportunity" | "echoesApollo17"
  | "citelabHome" | "citelabBuilder" | "citelabMobile"
  | "lifeosHome" | "lifeosCapstone" | "lifeosTasks"
  | "openclipDashboard" | "titanicModels" | "titanicConfusion";

export interface Theme {
  bg: string;
  fg: string;
  accent: string;
  accent2: string;
  onAccent: string;
  mode: "dark" | "light";
}

export interface DiagramNode { id: string; label: string; detail: string; note?: "simulated" | "planned" | "unverified" }
export interface Diagram {
  title: string;
  caption: string;
  layers: { title: string; nodes: DiagramNode[] }[];
  edges: [string, string][];
}

export interface Repo {
  url: string;
  /** public = checked reachable without login; private = show label, never link */
  visibility: "public" | "private";
  verifiedOn?: string;
}

export interface Project {
  slug: string;
  kind: "project" | "research";
  name: string;
  tagline: string;
  category: Category;
  status: Status;
  /** false = status inferred from README wording — confirm before publishing */
  statusConfirmed: boolean;
  featured?: boolean;
  rank: number;
  theme: Theme;
  coverVariant: "split" | "monolith" | "ledger";
  featureLayout: "index" | "grid";
  purpose: string;
  summary: string;
  problem: string;
  why: string;
  users: string;
  role: string;
  disciplines: DisciplineId[];
  features: { title: string; body: string }[];
  stack: { group: string; items: string[] }[];
  diagram?: Diagram;
  decisions: { title: string; body: string }[];
  challenges: { challenge: string; response: string }[];
  verification: string[];
  results: string[];
  limitations: string[];
  future: string[];
  missingEvidence: string[];
  images: ImageKey[];
  imageAlt?: string;
  imageCaptions?: string[];
  mediaNote?: string;
  repo?: Repo;
  demo?: { url: string; label: string };
}

export type Maturity = "Concept" | "Proposed research" | "Experiment in progress" | "Prototype" | "Completed experiment" | "Verified result";
export const maturityOrder: Maturity[] = [
  "Concept", "Proposed research", "Experiment in progress", "Prototype", "Completed experiment", "Verified result",
];

export interface ResearchEntry {
  slug: string;
  name: string;
  tagline: string;
  maturity: Maturity;
  status: Status;
  theme: Theme;
  /** content === null renders an honest "awaiting evidence" slot */
  fields: { label: string; content: string | string[] | null }[];
  iterations?: string[];
  projectSlug?: string;
  images: ImageKey[];
}
