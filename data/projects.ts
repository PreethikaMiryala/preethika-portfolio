import type { Project } from "./types";

/**
 * Add a project by filling in one of these entries (or appending a new one).
 * Every field except `id`, `title` and `color` is optional; missing links are simply hidden.
 * An entry with title "Coming soon" renders as an empty placeholder slot.
 */
export const projects: Project[] = [
  { id: "p1", title: "Coming soon", color: "blue" },
  { id: "p2", title: "Coming soon", color: "beige" },
  { id: "p3", title: "Coming soon", color: "sage" },
  { id: "p4", title: "Coming soon", color: "rose" },
];

export const isPlaceholder = (p: Project) => p.title === "Coming soon";
