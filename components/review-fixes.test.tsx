import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Archive } from "@/components/sections/internship/Archive";
import { JourneyIndex } from "@/components/sections/internship/JourneyIndex";
import { CompanyPlatforms } from "@/components/sections/internship/CompanyPlatforms";
import { Projects } from "@/components/sections/Projects";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { tasks } from "@/data/internship";

describe("review fixes", () => {
  it("gives the Training rail category a scroll target", () => {
    const { container } = render(<Archive />);
    expect(container.querySelector('[data-cat="training"]')).not.toBeNull();
  });

  it("Learnings link resets the archive filter to 'all' so the training block exists", async () => {
    const seen: string[] = [];
    window.addEventListener("archive-filter", (e) => seen.push((e as CustomEvent).detail));
    render(<JourneyIndex />);
    await userEvent.click(screen.getByRole("link", { name: /learnings/i }));
    expect(seen).toContain("all");
  });

  it("counts only work tasks under 'All Work' and uses the same rule in the rail and chips", () => {
    render(<Archive />);
    expect(screen.getByRole("button", { name: "All Work" }).textContent).toContain("26");
    const rail = screen.getByRole("navigation", { name: "Internship categories" });
    expect(within(rail).getByText("Automation").closest("button")!.textContent).toContain("03");
  });

  it("platform counts exclude training items", () => {
    render(<CompanyPlatforms />);
    const work = tasks.filter((t) => t.kind === "work" && t.tools.some((x) => x.toLowerCase().startsWith("fynd"))).length;
    expect(screen.getByText(new RegExp(`^${work} tasks? tagged`))).toBeInTheDocument();
  });

  it("pads an empty project list to four placeholder slots", () => {
    render(<Projects items={[]} />);
    expect(screen.getAllByText(/coming soon/i)).toHaveLength(4);
  });

  it("renders a screenshot image when a task has media", async () => {
    render(<Archive tasks={[{ ...tasks[0], media: "/shots/a.png" }]} />);
    await userEvent.click(screen.getByRole("button", { name: /AWB Already Created/ }));
    expect(within(screen.getByRole("dialog")).getByRole("img")).toHaveAttribute("src", "/shots/a.png");
  });

  it("marks the resume button as coming soon when the file is missing", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, headers: new Headers() }));
    render(<ResumeButton className="x">Download resume</ResumeButton>);
    await waitFor(() => expect(screen.getByText(/coming soon/i)).toBeInTheDocument());
    expect(screen.queryByRole("link", { name: /download resume/i })).toBeNull();
    vi.unstubAllGlobals();
  });

  it("links the resume when the PDF exists", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, headers: new Headers({ "content-type": "application/pdf" }) }));
    render(<ResumeButton className="x">Download resume</ResumeButton>);
    await waitFor(() => expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute("href", "/resume.pdf"));
    vi.unstubAllGlobals();
  });
});
