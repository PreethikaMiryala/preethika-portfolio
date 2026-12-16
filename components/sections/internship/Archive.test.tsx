import { describe, it, expect } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Archive } from "./Archive";
import { tasks } from "@/data/internship";

describe("Archive", () => {
  it("shows only the 6 training items, with a learning-not-work note, under the Training filter", async () => {
    render(<Archive />);
    await userEvent.click(screen.getByRole("button", { name: "Training" }));
    expect(screen.getAllByTestId("task-entry")).toHaveLength(6);
    expect(screen.getByText(/learning activities, not delivered work/i)).toBeInTheDocument();
  });

  it("opens a detail dialog for the clicked task and closes it with Escape", async () => {
    render(<Archive />);
    await userEvent.click(screen.getByRole("button", { name: /AWB Already Created Issue Resolution/ }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "AWB Already Created Issue Resolution" })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("omits the Outcome section when a task has no verified outcome", async () => {
    render(<Archive />);
    await userEvent.click(screen.getByRole("button", { name: /User Creation and Management/ }));
    expect(within(screen.getByRole("dialog")).queryByText(/^Outcome$/)).toBeNull();
  });

  it("shows an Outcome section only when the task provides one", async () => {
    const withOutcome = [{ ...tasks[0], outcome: "Verified outcome text" }];
    render(<Archive tasks={withOutcome} />);
    await userEvent.click(screen.getByRole("button", { name: /AWB Already Created/ }));
    expect(within(screen.getByRole("dialog")).getByText("Verified outcome text")).toBeInTheDocument();
  });

  it("shows an empty state when a filter matches nothing", async () => {
    render(<Archive tasks={[tasks[0]]} />);
    await userEvent.click(screen.getByRole("button", { name: "Dashboards" }));
    expect(screen.getByText(/No tasks in this view/i)).toBeInTheDocument();
  });

  it("returns focus to the trigger after the panel closes", async () => {
    render(<Archive />);
    const trigger = screen.getByRole("button", { name: /User Creation and Management/ });
    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(trigger).toHaveFocus();
  });
});
