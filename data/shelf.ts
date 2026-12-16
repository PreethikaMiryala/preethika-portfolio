import { aboutParagraphs } from "./about";
import { certification, education } from "./education";
import { categories, company, tasks as allTasks } from "./internship";
import { isPlaceholder, projects } from "./projects";
import { site } from "./site";
import { skillGroups } from "./skills";
import type { Project, Task } from "./types";

export const MAX_PROJECT_BOOKS = 3;

export type Page =
  | { type: "intro"; eyebrow: string; title: string; body: string[] }
  | { type: "tasks"; label: string; letter: string; continued: boolean; note?: string; tasks: Task[] }
  | { type: "facts"; title: string; items: { label: string; value: string }[] }
  | { type: "groups"; title: string; groups: { label: string; items: string[] }[] }
  | { type: "placeholder"; title: string; text: string }
  | { type: "project"; part: "story" | "build"; project: Project }
  | { type: "links"; title: string; items: { label: string; href: string }[] };

export type Book = {
  id: string;
  kind: "internship" | "about" | "skills" | "education" | "certification" | "contact" | "project";
  title: string;
  subtitle: string;
  blurb: string;
  pages: Page[];
  /** Spine size (scene units) and colours. */
  look: { w: number; h: number; color: string; ink: string };
};

const LEARNING_NOTE = "Learning activities, not delivered work.";

/** Splits n items into the fewest pages of at most `per` items, as evenly as possible. */
function chunk<T>(items: T[], per: number): T[][] {
  if (!items.length) return [];
  const pages = Math.ceil(items.length / per);
  const size = Math.ceil(items.length / pages);
  return Array.from({ length: pages }, (_, i) => items.slice(i * size, (i + 1) * size));
}

export function buildInternshipPages(tasks: Task[], perPage = 4): Page[] {
  const pages: Page[] = [
    {
      type: "intro",
      eyebrow: `${company.name} · ${company.role}`,
      title: "My internship journey",
      body: [company.duration, company.intro],
    },
  ];
  for (const c of categories) {
    const inCat = tasks.filter((t) => t.category === c.id);
    chunk(inCat, perPage).forEach((group, i) =>
      pages.push({
        type: "tasks",
        label: c.label,
        letter: c.letter,
        continued: i > 0,
        note: c.id === "training" ? LEARNING_NOTE : undefined,
        tasks: group,
      }),
    );
  }
  return pages;
}

export function buildProjectPages(p: Project, n: number): Page[] {
  if (isPlaceholder(p)) {
    return [
      {
        type: "placeholder",
        title: `Project 0${n}`,
        text: "A project will live here. Add its details in data/projects.ts and this book fills itself in.",
      },
    ];
  }
  return [
    { type: "project", part: "story", project: p },
    { type: "project", part: "build", project: p },
  ];
}

export function buildBooks(): Book[] {
  const work = allTasks.filter((t) => t.kind === "work").length;
  const training = allTasks.length - work;
  const projectBooks: Book[] = projects.slice(0, MAX_PROJECT_BOOKS).map((p, i) => ({
    id: `project-${i + 1}`,
    kind: "project",
    title: isPlaceholder(p) ? `Project 0${i + 1}` : p.title,
    subtitle: isPlaceholder(p) ? "Coming soon" : "Project",
    blurb: isPlaceholder(p) ? "An empty slot, waiting for a project." : (p.overview ?? "Project details inside."),
    pages: buildProjectPages(p, i + 1),
    look: { w: 40, h: 236 - i * 8, color: ["#d9a066", "#d9cdba", "#a7b49a"][i], ink: "#2b2118" },
  }));

  return [
    {
      id: "internship", kind: "internship", title: "Internship", subtitle: `${company.name} · ${company.role}`,
      blurb: `${company.duration} · ${work} tasks and ${training} training items, each listed on its own.`,
      pages: buildInternshipPages(allTasks, 4),
      look: { w: 74, h: 252, color: "#8c4a2f", ink: "#f0d9a8" },
    },
    {
      id: "about", kind: "about", title: "About", subtitle: "A little about me",
      blurb: "Who I am and what I like building.",
      pages: [
        { type: "intro", eyebrow: "About", title: "A little about me.", body: aboutParagraphs },
        {
          type: "facts", title: "At a glance",
          items: [
            { label: "Degree", value: education.degree },
            { label: "Institution", value: education.institution },
            { label: "GPA", value: education.gpa.toFixed(2) },
            { label: "Years", value: "2024–2027" },
            { label: "Based in", value: education.location },
          ],
        },
      ],
      look: { w: 32, h: 238, color: "#e9dcc0", ink: "#3a2c1d" },
    },
    {
      id: "skills", kind: "skills", title: "Skills", subtitle: "Technical skills",
      blurb: "Frontend, backend, data, generative AI and automation.",
      pages: [
        { type: "groups", title: "Technical skills", groups: skillGroups.slice(0, 3).map((g) => ({ label: g.label, items: g.skills })) },
        { type: "groups", title: "And more", groups: skillGroups.slice(3).map((g) => ({ label: g.label, items: g.skills })) },
      ],
      look: { w: 36, h: 246, color: "#a7b49a", ink: "#26301f" },
    },
    {
      id: "education", kind: "education", title: "Education", subtitle: "BITS Pilani – NxtWave",
      blurb: `${education.degree}, ${education.start} – ${education.end}.`,
      pages: [
        {
          type: "facts", title: education.institution,
          items: [
            { label: "Degree", value: education.degree },
            { label: "From", value: education.start },
            { label: "To", value: education.end },
            { label: "GPA", value: education.gpa.toFixed(2) },
          ],
        },
      ],
      look: { w: 34, h: 228, color: "#7c93b8", ink: "#0f1a2c" },
    },
    {
      id: "certification", kind: "certification", title: "Certification", subtitle: `${certification.issuer} · ${certification.title}`,
      blurb: `${certification.dates}.`,
      pages: [
        { type: "intro", eyebrow: certification.issuer, title: certification.title, body: [certification.dates] },
        { type: "groups", title: "Three learning areas", groups: certification.areas.map((a) => ({ label: `${a.n} ${a.title}`, items: [a.text] })) },
      ],
      look: { w: 32, h: 242, color: "#c9a3a0", ink: "#3a1f1d" },
    },
    {
      id: "contact", kind: "contact", title: "Contact", subtitle: "Have an idea?",
      blurb: "Let's make it real.",
      pages: [
        {
          type: "links", title: "Have an idea? Let's make it real.",
          items: [
            { label: site.email, href: `mailto:${site.email}` },
            { label: site.phone, href: `tel:${site.phone}` },
            { label: "LinkedIn", href: site.links.linkedin },
            { label: "GitHub", href: site.links.github },
            { label: "Medium", href: site.links.medium },
            { label: "Website", href: site.links.website },
          ],
        },
      ],
      look: { w: 28, h: 222, color: "#2b2723", ink: "#e9dcc0" },
    },
    ...projectBooks,
  ];
}

/** Left x of each item laid out left to right from x0 with a small gap. */
export function layoutBay(items: { w: number }[], x0: number, gap = 2): number[] {
  const xs: number[] = [];
  let x = x0;
  for (const it of items) {
    xs.push(x);
    x += it.w + gap;
  }
  return xs;
}
