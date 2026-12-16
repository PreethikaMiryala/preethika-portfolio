import { describe, it, expect } from "vitest";
import { buildInternshipPages, buildProjectPages, buildBooks, layoutBay, MAX_PROJECT_BOOKS } from "./shelf";
import { tasks } from "./internship";
import type { Page } from "./shelf";

const taskPages = (pages: Page[]) => pages.filter((p): p is Extract<Page, { type: "tasks" }> => p.type === "tasks");

describe("buildInternshipPages", () => {
  const pages = buildInternshipPages(tasks, 4);

  it("opens with the company intro page", () => {
    expect(pages[0].type).toBe("intro");
  });
  it("lists every one of the 32 tasks exactly once", () => {
    const ids = taskPages(pages).flatMap((p) => p.tasks.map((t) => t.id));
    expect(ids).toHaveLength(32);
    expect(new Set(ids).size).toBe(32);
  });
  it("never puts more than perPage tasks on a page", () => {
    for (const p of taskPages(pages)) expect(p.tasks.length).toBeLessThanOrEqual(4);
  });
  it("keeps training on its own pages, after all work, with a learning note", () => {
    const tp = taskPages(pages);
    const firstTraining = tp.findIndex((p) => p.tasks.some((t) => t.kind === "training"));
    for (const [i, p] of tp.entries()) {
      const training = p.tasks.filter((t) => t.kind === "training").length;
      expect(training === 0 || training === p.tasks.length).toBe(true);
      if (i >= firstTraining) {
        expect(p.tasks.every((t) => t.kind === "training")).toBe(true);
        expect(p.note).toMatch(/learning/i);
      }
    }
  });
  it("marks continuation pages of a split category", () => {
    const a = taskPages(pages).filter((p) => p.letter === "A");
    expect(a.map((p) => p.continued)).toEqual([false, true, true]);
  });
  it("tolerates no tasks", () => {
    expect(buildInternshipPages([], 4)).toHaveLength(1);
  });
});

describe("buildProjectPages", () => {
  it("returns a single placeholder page for an empty slot", () => {
    const pages = buildProjectPages({ id: "p1", title: "Coming soon", color: "blue" }, 1);
    expect(pages).toHaveLength(1);
    expect(pages[0].type).toBe("placeholder");
  });
  it("returns story and build pages for a real project", () => {
    const pages = buildProjectPages({ id: "p1", title: "Demo", color: "blue", overview: "x" }, 1);
    expect(pages.map((p) => p.type)).toEqual(["project", "project"]);
  });
});

describe("buildBooks", () => {
  const books = buildBooks();
  it("has the internship book and at most three project books", () => {
    expect(books.find((b) => b.kind === "internship")).toBeTruthy();
    expect(books.filter((b) => b.kind === "project").length).toBeLessThanOrEqual(MAX_PROJECT_BOOKS);
    expect(books.filter((b) => b.kind === "project").length).toBe(3);
  });
  it("makes the internship book the fattest", () => {
    const fat = books.find((b) => b.kind === "internship")!;
    for (const b of books) if (b !== fat) expect(b.look.w).toBeLessThan(fat.look.w);
  });
  it("has unique ids and every book has at least one page", () => {
    expect(new Set(books.map((b) => b.id)).size).toBe(books.length);
    for (const b of books) expect(b.pages.length).toBeGreaterThan(0);
  });
});

describe("layoutBay", () => {
  it("places items left to right without overlap", () => {
    const xs = layoutBay([{ w: 30 }, { w: 60 }, { w: 20 }], 100, 2);
    expect(xs).toEqual([100, 132, 194]);
  });
});
