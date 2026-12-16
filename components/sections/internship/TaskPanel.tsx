"use client";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Task } from "@/data/types";
import { categories } from "@/data/internship";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-ink/20 pt-4">
      <h3 className="label mb-2 text-ink/50">{label}</h3>
      {children}
    </section>
  );
}

function Panel({ task, onClose }: { task: Task; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !ref.current) return;
      const f = ref.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);

  const cat = categories.find((c) => c.id === task.category);
  const isTraining = task.kind === "training";

  return (
    <div className="fixed inset-0 z-[90]">
      <motion.button
        type="button"
        aria-label="Close details"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-ink/40"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-panel-title"
        data-lenis-prevent
        className="absolute bottom-0 right-0 max-h-[88svh] w-full overflow-y-auto border-t border-ink bg-ivory p-6 md:top-0 md:max-h-none md:w-[min(560px,100%)] md:border-l md:border-t-0 md:p-10"
        initial={{ y: "100%", x: 0 }}
        animate={{ y: 0, x: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-8 flex items-start justify-between gap-4">
          <p className="label text-ink/60">
            {cat?.letter} — {cat?.label} · No. {String(task.n).padStart(2, "0")}
          </p>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink hover:bg-ink hover:text-ivory">
            <X size={16} aria-hidden />
          </button>
        </div>

        <h2 id="task-panel-title" className="font-display text-5xl uppercase leading-[0.92] md:text-6xl">{task.title}</h2>

        <div className="mt-8 space-y-6">
          {isTraining && (
            <p className="label border border-ink bg-beige p-3 leading-relaxed">
              Training activity — a learning activity, not a delivered assignment.
            </p>
          )}
          <Field label="Overview"><p className="text-lg leading-relaxed">{task.summary}</p></Field>
          {task.objective && <Field label="Objective"><p className="leading-relaxed">{task.objective}</p></Field>}
          {task.problem && <Field label="Problem / requirement"><p className="leading-relaxed">{task.problem}</p></Field>}
          {!isTraining && task.contribution && <Field label="My contribution"><p className="leading-relaxed">{task.contribution}</p></Field>}
          {task.tools.length > 0 && (
            <Field label="Tools & platforms">
              <ul className="flex flex-wrap gap-2">
                {task.tools.map((t) => <li key={t} className="label border border-ink px-2.5 py-1.5">{t}</li>)}
              </ul>
            </Field>
          )}
          {task.outcome && <Field label="Outcome"><p className="leading-relaxed">{task.outcome}</p></Field>}
          <Field label="Screenshots">
            <div className="flex aspect-[16/9] items-center justify-center bg-beige/60">
              <span className="label text-ink/50">{task.media ? "Screenshot" : "Screenshot placeholder"}</span>
            </div>
          </Field>
        </div>
      </motion.div>
    </div>
  );
}

export function TaskPanel({ task, onClose }: { task: Task | null; onClose: () => void }) {
  return <AnimatePresence>{task && <Panel key={task.id} task={task} onClose={onClose} />}</AnimatePresence>;
}
