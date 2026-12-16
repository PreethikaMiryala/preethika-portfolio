"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

/**
 * Download link for /resume.pdf. Until the file is added to /public it renders a
 * disabled "coming soon" button instead of a link that would 404.
 */
export function ResumeButton({ className, children }: { className: string; children: React.ReactNode }) {
  const [state, setState] = useState<"checking" | "ok" | "missing">("checking");
  useEffect(() => {
    let live = true;
    fetch(site.resumeUrl, { method: "HEAD" })
      .then((r) => live && setState(r.ok && (r.headers.get("content-type") ?? "").includes("pdf") ? "ok" : "missing"))
      .catch(() => live && setState("missing"));
    return () => { live = false; };
  }, []);

  if (state === "missing") {
    return (
      <button type="button" disabled title="The resume PDF has not been added yet" className={`${className} cursor-not-allowed opacity-50`}>
        Resume — coming soon
      </button>
    );
  }
  return <a href={site.resumeUrl} download className={className}>{children}</a>;
}
