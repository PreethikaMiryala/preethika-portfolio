export type CategoryId =
  | "easyecom" | "fynd" | "api" | "automation" | "dashboards" | "support" | "training";

export type Task = {
  id: string;
  /** Display number, sequential across the whole archive. */
  n: number;
  category: CategoryId;
  /** "training" items are learning activities, never presented as delivered work. */
  kind: "work" | "training";
  title: string;
  /** Short explanation shown on the entry and at the top of the detail panel. */
  summary: string;
  tools: string[];
  /** Extra filters this task should also appear under. */
  tags: CategoryId[];
  /** Large feature layout instead of a compact row. */
  featured?: boolean;
  /** Optional detail fields. Fill in only what is true; empty ones are hidden. */
  objective?: string;
  problem?: string;
  contribution?: string;
  /** Only set when a real, verified outcome exists. */
  outcome?: string;
  /** Path of a screenshot in /public, if any. */
  media?: string;
};

export type Project = {
  id: string;
  title: string;
  overview?: string;
  problem?: string;
  features?: string[];
  stack?: string[];
  contribution?: string;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  color: "blue" | "beige" | "sage" | "rose";
};

export type SkillGroup = { id: string; label: string; icon: string; skills: string[] };
