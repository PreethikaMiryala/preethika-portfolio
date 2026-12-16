import type { Project } from "./types";

/**
 * Up to three projects get a book on the shelf. Replace a "Coming soon" entry with real details
 * (title, overview, problem, features, stack, contribution, image, liveUrl, githubUrl).
 * Every field except `id`, `title` and `color` is optional; missing links are simply not shown.
 */
export const projects: Project[] = [
  { id: "p1", title: "Coming soon", color: "blue" },
  { id: "p2", title: "Coming soon", color: "beige" },
  { id: "p3", title: "Coming soon", color: "sage" },
];

export const isPlaceholder = (p: Project) => p.title === "Coming soon";
