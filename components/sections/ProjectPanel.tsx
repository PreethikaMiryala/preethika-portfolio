"use client";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/types";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-ink/20 pt-4">
      <h3 className="label mb-2 text-ink/50">{label}</h3>
      {children}
    </section>
  );
}

function Panel({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[90]">
      <motion.button
        type="button" aria-label="Close details" tabIndex={-1} onClick={onClose}
        className="absolute inset-0 bg-ink/40"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      />
      <motion.div
        role="dialog" aria-modal="true" aria-labelledby="project-title" data-lenis-prevent
        className="absolute bottom-0 right-0 max-h-[90svh] w-full overflow-y-auto border-t border-ink bg-ivory p-6 md:top-0 md:max-h-none md:w-[min(640px,100%)] md:border-l md:border-t-0 md:p-10"
        initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-8 flex items-start justify-between">
          <p className="label text-ink/60">Project</p>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center border border-ink hover:bg-ink hover:text-ivory">
            <X size={16} aria-hidden />
          </button>
        </div>
        <h2 id="project-title" className="font-display text-5xl uppercase leading-[0.92] md:text-6xl">{project.title}</h2>
        <div className="mt-8 space-y-6">
          {project.overview && <Field label="Overview"><p className="text-lg leading-relaxed">{project.overview}</p></Field>}
          {project.problem && <Field label="Problem being solved"><p className="leading-relaxed">{project.problem}</p></Field>}
          {project.features?.length ? (
            <Field label="Key features">
              <ul className="list-disc space-y-1 pl-5 leading-relaxed">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </Field>
          ) : null}
          {project.stack?.length ? (
            <Field label="Technology stack">
              <ul className="flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="label border border-ink px-2.5 py-1.5">{s}</li>)}</ul>
            </Field>
          ) : null}
          {project.contribution && <Field label="My contribution"><p className="leading-relaxed">{project.contribution}</p></Field>}
          <Field label="Screenshots">
            {project.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.image} alt={`${project.title} screenshot`} className="w-full" loading="lazy" />
            ) : (
              <div className="flex aspect-[16/9] items-center justify-center bg-beige/60"><span className="label text-ink/50">Screenshot placeholder</span></div>
            )}
          </Field>
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-2 bg-ink px-5 py-3.5 text-ivory hover:bg-blue">
                  Live demo <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-2 border border-ink px-5 py-3.5 hover:bg-ink hover:text-ivory">
                  GitHub repository <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectPanel({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return <AnimatePresence>{project && <Panel key={project.id} project={project} onClose={onClose} />}</AnimatePresence>;
}
