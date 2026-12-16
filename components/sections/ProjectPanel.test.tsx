import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectPanel } from "./ProjectPanel";
import { Projects } from "./Projects";
import type { Project } from "@/data/types";

const base: Project = { id: "x", title: "Demo", color: "blue", overview: "An overview." };

describe("ProjectPanel", () => {
  it("hides the live demo link when none is provided", () => {
    render(<ProjectPanel project={{ ...base, githubUrl: "https://github.com/x/y" }} onClose={() => {}} />);
    expect(screen.queryByRole("link", { name: /live demo/i })).toBeNull();
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute("href", "https://github.com/x/y");
  });
  it("shows no links at all for a project without any", () => {
    render(<ProjectPanel project={base} onClose={() => {}} />);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});

describe("Projects", () => {
  it("renders placeholder slots as 'Coming soon' without links", () => {
    render(<Projects />);
    expect(screen.getAllByText(/coming soon/i).length).toBeGreaterThanOrEqual(4);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
