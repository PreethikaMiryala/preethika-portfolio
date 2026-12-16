import { describe, it, expect } from "vitest";
import { tasks } from "@/data/internship";
import { filterTasks, countByCategory } from "./archive";

describe("filterTasks", () => {
  it("returns everything for 'all'", () => {
    expect(filterTasks(tasks, "all")).toHaveLength(32);
  });
  it("includes tagged tasks under automation", () => {
    const titles = filterTasks(tasks, "automation").map((t) => t.title);
    expect(titles).toContain("Python-Based Postman Automation");
    expect(titles).toContain("AWB-Based Shipment Tracking Sheet");
    expect(titles).toContain("Date-Range Sales Reporting Automation");
  });
  it("returns only training items for 'training'", () => {
    const r = filterTasks(tasks, "training");
    expect(r).toHaveLength(6);
    expect(r.every((t) => t.kind === "training")).toBe(true);
  });
  it("returns [] for an empty list", () => {
    expect(filterTasks([], "api")).toEqual([]);
  });
});

describe("countByCategory", () => {
  it("counts tasks per primary category", () => {
    const c = countByCategory(tasks);
    expect(c.easyecom).toBe(9);
    expect(c.fynd).toBe(5);
    expect(c.api).toBe(3);
    expect(c.automation).toBe(2);
    expect(c.dashboards).toBe(4);
    expect(c.support).toBe(3);
    expect(c.training).toBe(6);
  });
});
