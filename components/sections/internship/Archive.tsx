"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { tasks as allTasks, categories, filters } from "@/data/internship";
import type { CategoryId, Task } from "@/data/types";
import { countByCategory, filterTasks } from "@/lib/archive";
import { CategoryRail } from "./CategoryRail";
import { FilterBar } from "./FilterBar";
import { TaskEntry } from "./TaskEntry";
import { TaskPanel } from "./TaskPanel";
import { TrainingBlock } from "./TrainingBlock";
import { accentBg } from "./accent";

type Filter = "all" | CategoryId;

export function Archive({ tasks = allTasks }: { tasks?: Task[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Task | null>(null);
  const [active, setActive] = useState<CategoryId | null>(null);
  const [progress, setProgress] = useState(0);
  const trigger = useRef<HTMLElement | null>(null);
  const root = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => filterTasks(tasks, filter), [tasks, filter]);
  const work = filtered.filter((t) => t.kind === "work");
  const training = filtered.filter((t) => t.kind === "training");
  // Same rule as the filter chips: a task counts under its category and any extra tags.
  const counts = useMemo(() => {
    const base = countByCategory(tasks);
    for (const c of categories) base[c.id] = filterTasks(tasks, c.id).length;
    return base;
  }, [tasks]);

  // "Automation" link in the journey index sets the filter from outside.
  useEffect(() => {
    const on = (e: Event) => setFilter((e as CustomEvent<Filter>).detail);
    window.addEventListener("archive-filter", on);
    return () => window.removeEventListener("archive-filter", on);
  }, []);

  // Progress through the archive.
  useEffect(() => {
    const on = () => {
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.5 - r.top) / Math.max(1, r.height);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [filtered.length]);

  // Active category = the last group whose top has passed 35% of the viewport.
  useEffect(() => {
    const groups = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-cat]") ?? []);
    if (!groups.length) return setActive(null);
    const on = () => {
      let cur: CategoryId = groups[0].dataset.cat as CategoryId;
      for (const g of groups) if (g.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = g.dataset.cat as CategoryId;
      setActive(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [filter, filtered.length]);

  const onOpen = useCallback((t: Task, el: HTMLElement) => {
    trigger.current = el;
    setOpen(t);
  }, []);
  const onClose = useCallback(() => {
    setOpen(null);
    trigger.current?.focus();
  }, []);

  const jump = (c: CategoryId) => {
    const go = () => document.querySelector(`[data-cat="${c}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (filter !== "all") {
      setFilter("all");
      setTimeout(go, 60);
    } else go();
  };

  const groups = categories
    .filter((c) => c.id !== "training")
    .map((c) => ({ c, items: work.filter((t) => t.category === c.id) }))
    .filter((g) => g.items.length);

  const filterLabel = filters.find((f) => f.id === filter)?.label ?? "";
  const empty = filtered.length === 0;

  return (
    <section id="int-tasks" className="scroll-mt-16 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h3 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
            <span className="text-blue">03</span> Tasks
          </h3>
          <p className="label hidden max-w-xs text-right text-ink/60 md:block">
            Every assignment, individually. Open any entry for the detail.
          </p>
        </div>

        <div className="sticky top-14 z-30 -mx-5 border-b border-ink/15 bg-ivory/95 px-5 md:static md:mx-0 md:border-0 md:bg-transparent md:px-0">
          <FilterBar value={filter} onChange={setFilter} tasks={tasks} />
          <div className="h-px w-full bg-ink/10 md:hidden" aria-hidden>
            <div className="h-px bg-ink transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>

        <div ref={root} className="mt-8 grid gap-10 lg:grid-cols-[17rem_1fr]">
          <CategoryRail counts={counts} active={active} progress={progress} onSelect={jump} />

          <div className="min-w-0">
            {empty && (
              <p className="label border border-dashed border-ink/40 p-10 text-center">No tasks in this view</p>
            )}

            {/* Re-keyed per filter so the new list fades in; no exit phase, so old entries never linger in the DOM. */}
            <motion.div
                key={filter}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {filter === "all"
                  ? groups.map(({ c, items }) => (
                      <div key={c.id} data-cat={c.id} className="mb-14 scroll-mt-24">
                        <div className="mb-2 flex items-center gap-3">
                          <span className={`flex h-9 w-9 items-center justify-center font-display text-xl ${accentBg[c.id]}`}>{c.letter}</span>
                          <h4 className="label">{c.label}</h4>
                          <span className="label ml-auto text-ink/50">{items.length}</span>
                        </div>
                        {items.map((t) => <TaskEntry key={t.id} task={t} onOpen={onOpen} />)}
                      </div>
                    ))
                  : work.length > 0 && (
                      <div className="mb-14">
                        <h4 className="label mb-2">{filterLabel} · {work.length}</h4>
                        {work.map((t) => <TaskEntry key={t.id} task={t} onOpen={onOpen} />)}
                      </div>
                    )}

                <TrainingBlock items={training} onOpen={onOpen} />
            </motion.div>
          </div>
        </div>
      </div>
      <TaskPanel task={open} onClose={onClose} />
    </section>
  );
}
