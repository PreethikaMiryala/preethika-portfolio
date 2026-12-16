"use client";
import { filters } from "@/data/internship";
import type { CategoryId, Task } from "@/data/types";
import { filterTasks } from "@/lib/archive";

type Filter = "all" | CategoryId;

export function FilterBar({ value, onChange, tasks }: { value: Filter; onChange: (f: Filter) => void; tasks: Task[] }) {
  return (
    <div role="group" aria-label="Filter internship work" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-3 md:mx-0 md:flex-wrap md:px-0">
      {filters.map((f) => {
        const active = value === f.id;
        return (
          <button
            key={f.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(f.id)}
            className={`label shrink-0 border border-ink px-3 py-2 transition-colors ${
              active ? "bg-ink text-ivory" : "hover:bg-beige"
            }`}
          >
            {f.label}
            <sup aria-hidden className="ml-1.5 opacity-60">{filterTasks(tasks, f.id).filter((t) => f.id === "training" || t.kind === "work").length}</sup>
          </button>
        );
      })}
    </div>
  );
}
