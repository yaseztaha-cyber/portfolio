import type { DisciplineId } from "./types";

/**
 * SINGLE SOURCE OF TRUTH for identity.
 * Change the name, school, grade or links here and the whole site (navigation, hero,
 * footer, metadata at runtime) updates. Static <head> tags in index.html must be edited too.
 */
export const profile = {
  name: "Yassen Taha Hussainy Elnasher",
  nameLines: ["Yassen Taha", "Hussainy Elnasher"],
  firstName: "Yassen",
  role: "Software Engineer & AI Developer",
  school: "STEM Gharbiya, Egypt",
  grade: "Grade 11",
  graduation: "2028",
  siteUrl: "https://yassen-taha-portfolio.yaseztaha.workers.dev", // replace after approved deployment
  links: {
    github: "https://github.com/yaseztaha-cyber",
    linkedin: "https://www.linkedin.com/in/yassen-elnasher-560710418",
  },
  /** No approved address yet. Set a string here to light up the email action everywhere. */
  email: "yaseztaha@gmail.com",
  /** show "evidence still needed" panels on case studies (turn off before public launch if preferred) */
  showEvidenceGaps: true,

  headline: ["Hard ideas,", "working systems."],
  heroIntro:
    "I'm a Grade 11 student who builds the whole system — interface, data model, pipeline — then writes down exactly where it breaks. AI that shows its sources, monitoring software that separates tested from proven, and study tools for Egypt's STEM schools.",

  manifesto:
    "I learn difficult things by building them end to end, and I keep the receipts: tests where they exist, limitations beside the features, and a plain status on every repository. Some of it is finished. Some of it is paused. All of it is honest.",

  principles: [
    { title: "Say what is tested — and what isn't.", body: "Passing software tests is not the same as being right about the world. I try to keep the two sentences apart, especially in anything that touches environmental or health data." },
    { title: "Make the system show its work.", body: "My research tools trace every claim back to a source passage. If a system can't explain why it answered, I treat that as a bug." },
    { title: "Limitations belong next to features.", body: "Every README I write has a limitations section. It is the part I would want to read first." },
    { title: "Ship the slice, then improve it.", body: "A playable v0.1 teaches more than a perfect plan. I'd rather measure an ugly first version than imagine a beautiful one." },
    { title: "Build for the people in front of me.", body: "Many of my tools exist because students at STEM schools needed something: citation practice, journal feedback, revision material, a planner." },
  ],

  howIThink: [
    { label: "Problem solving", body: "I start by writing the failure case. What would a wrong answer look like, and who would be misled by it?" },
    { label: "Architecture", body: "Small services with typed boundaries. Pure logic in shared packages so it can be unit-tested without a browser, a camera or a database." },
    { label: "Software development", body: "Full-stack by default — React or Next on the front, Node or Python behind — with migrations, seeds and test commands documented so a stranger can run them." },
    { label: "Research", body: "Claims need sources, models need honest validation. My Titanic project is about methodology — leakage-free cross-validation — more than the leaderboard." },
    { label: "Experimentation", body: "Measure against a baseline. My STEM research assistant has a v0.1 baseline and a v0.2 report so improvement is a number, not a feeling." },
    { label: "Learning from failure", body: "Known issues, test reports and 'paused' labels are part of the repository, not something to hide." },
  ],

  journey: [
    { title: "The school", body: "I'm in Grade 11 at STEM Gharbiya, Egypt, expecting to graduate in 2028. STEM schools run on capstones, journals and rubrics — and several of my repositories are tools built around exactly that: Capstone Hub, STEM Journal Practice, CiteLab, a German revision project, a planner." },
    { title: "The systems", body: "PERN, Sea Sentry AI, OpenClip and an AI commerce platform are the full-stack end of my work: databases, message brokers, video pipelines, model inference, dashboards, and the awkward parts between them." },
    { title: "The evidence habit", body: "ResearchForge, the STEM Research Assistant and a leakage-free Titanic study are where I practise being careful: provenance, citation checking, baselines, error analysis." },
    { title: "The physical world", body: "My unfinished capstone, Bio Brown, moves the same questions off the screen: smart, sustainable food packaging and cauliflower preservation. It's in progress, and the research page says so." },
  ],

  beyond: [
    { label: "Academic activities", body: null as string | null },
    { label: "Competitions", body: null },
    { label: "Collaboration", body: "PERN and ECHOES are written as team projects in their repositories. Exact contributions are still to be confirmed." },
    { label: "Club involvement", body: "The DENK DEUTSCH identity belongs to a German-language club. Role to be confirmed." },
    { label: "Personal interests", body: null },
    { label: "Future ambitions", body: "Study Computer Science with a focus on AI and software engineering, and keep building practical technology along the way. Fuller statement to be approved." },
  ],

  interestsLine: "Computer Science · Artificial Intelligence · Software Engineering · Full-stack Development · Research and Experimentation · Human-computer interaction · Interactive systems · Scientific and environmental engineering",
};

export const disciplines: { id: DisciplineId; label: string; line: string }[] = [
  { id: "ai", label: "Artificial Intelligence", line: "Retrieval, claim verification, computer vision and forecasting — with measurable baselines where I have them." },
  { id: "software", label: "Software Engineering", line: "Typed boundaries, migrations, state machines and tests I can re-run." },
  { id: "fullstack", label: "Full-stack Development", line: "React, Next.js, Express, FastAPI, PostgreSQL, SQLite — the whole stack, wired together." },
  { id: "research", label: "Research & Experimentation", line: "Evidence-first tooling, honest validation, and a physical capstone in progress." },
  { id: "hci", label: "Human-Computer Interaction", line: "Interfaces that explain themselves — rubrics, citations, traceable answers, careful health wording." },
  { id: "interactive", label: "Interactive Systems", line: "3D spaceflight scenes, a Godot fighting game, live video and sensor dashboards." },
  { id: "environment", label: "Scientific & Environmental Engineering", line: "Sensor ingestion, coastal monitoring and food-preservation research." },
];
