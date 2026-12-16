import { describe, it, expect } from "vitest";
import { tasks, categories, filters } from "./internship";
import { skillGroups } from "./skills";
import { projects } from "./projects";

describe("internship data", () => {
  it("has 26 work tasks and 6 training items", () => {
    expect(tasks.filter((t) => t.kind === "work")).toHaveLength(26);
    expect(tasks.filter((t) => t.kind === "training")).toHaveLength(6);
  });

  it("has unique ids and sequential numbers", () => {
    expect(new Set(tasks.map((t) => t.id)).size).toBe(tasks.length);
    expect(tasks.map((t) => t.n)).toEqual(tasks.map((_, i) => i + 1));
  });

  it("keeps training separate from work", () => {
    for (const t of tasks.filter((t) => t.kind === "training")) expect(t.category).toBe("training");
    for (const t of tasks.filter((t) => t.kind === "work")) expect(t.category).not.toBe("training");
  });

  it("never ships an unverified outcome", () => {
    expect(tasks.some((t) => t.outcome)).toBe(false);
  });

  it("only uses known category ids in tags", () => {
    const ids = categories.map((c) => c.id);
    for (const t of tasks) for (const tag of t.tags) expect(ids).toContain(tag);
  });

  it("exposes the eight filters in order", () => {
    expect(filters.map((f) => f.label)).toEqual([
      "All Work", "EasyEcom", "FYND Integration", "API & Testing",
      "Automation", "Dashboards", "Technical Support", "Training",
    ]);
  });
});

describe("skills data", () => {
  it("has exactly six groups and no proficiency fields", () => {
    expect(skillGroups).toHaveLength(6);
    expect(JSON.stringify(skillGroups)).not.toMatch(/percent|level|proficien/i);
  });
});

describe("projects data", () => {
  it("ships only empty placeholder slots, at most three", () => {
    expect(projects.length).toBeLessThanOrEqual(3);
    for (const p of projects) {
      expect(p.liveUrl).toBeUndefined();
      expect(p.githubUrl).toBeUndefined();
    }
  });
});
