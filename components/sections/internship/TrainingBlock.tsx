"use client";
import type { Task } from "@/data/types";

export function TrainingBlock({ items, onOpen }: { items: Task[]; onOpen: (t: Task, el: HTMLElement) => void }) {
  if (!items.length) return null;
  return (
    <section id="int-learnings" data-cat="training" className="scroll-mt-24 border border-ink bg-beige p-5 md:p-10">
      <p className="label">05 — Learnings</p>
      <h3 className="mt-3 font-display text-5xl uppercase leading-[0.9] md:text-7xl">Training &amp; knowledge acquired</h3>
      <p className="mt-4 max-w-xl text-base leading-relaxed">
        These are learning activities, not delivered work — what I was trained on and came to understand during the internship.
      </p>
      <ul className="mt-8 grid gap-px bg-ink/30 md:grid-cols-2">
        {items.map((t) => (
          <li key={t.id} className="bg-beige">
            <button
              type="button"
              data-testid="task-entry"
              onClick={(e) => onOpen(t, e.currentTarget)}
              className="group flex w-full items-baseline gap-4 p-4 text-left transition-colors hover:bg-ivory"
            >
              <span className="font-display text-2xl" aria-hidden>{String(t.n).padStart(2, "0")}</span>
              <span className="text-lg font-semibold leading-tight">{t.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
