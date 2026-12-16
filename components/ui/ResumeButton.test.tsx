import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { ResumeButton } from "./ResumeButton";

describe("ResumeButton", () => {
  it("is marked coming soon when the PDF is missing", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, headers: new Headers() }));
    render(<ResumeButton className="x">Download resume</ResumeButton>);
    await waitFor(() => expect(screen.getByText(/coming soon/i)).toBeInTheDocument());
    expect(screen.queryByRole("link")).toBeNull();
    vi.unstubAllGlobals();
  });
  it("links to the PDF when it exists", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, headers: new Headers({ "content-type": "application/pdf" }) }));
    render(<ResumeButton className="x">Download resume</ResumeButton>);
    await waitFor(() => expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute("href", "/resume.pdf"));
    vi.unstubAllGlobals();
  });
});
