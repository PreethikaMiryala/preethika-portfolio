"use client";
import { categories } from "@/data/internship";
import type { CategoryId } from "@/data/types";

export function CategoryRail({
  counts, active, progress, onSelect,
}: {
  counts: Record<CategoryId, number>;
  active: CategoryId | null;
  progress: number;
  onSelect: (c: CategoryId) => void;
}) {
  return (
    <nav aria-label="Internship categories" className="sticky top-20 hidden self-start lg:block">
      <p className="label mb-4 text-ink/50">Categories</p>
      <div className="relative pl-5">
        <span className="absolute bottom-0 left-0 top-0 w-px bg-ink/15" aria-hidden />
        <span
          className="absolute left-0 top-0 w-px origin-top bg-ink transition-[height] duration-200"
          style={{ height: `${Math.round(progress * 100)}%` }}
          aria-hidden
        />
        <ul className="space-y-1">
          {categories.map((c) => {
            const on = active === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => onSelect(c.id)}
                  aria-current={on ? "true" : undefined}
                  className={`group flex w-full items-baseline gap-3 py-2 text-left transition-opacity ${on ? "opacity-100" : "opacity-45 hover:opacity-100"}`}
                >
                  <span aria-hidden className={`font-display text-2xl ${on ? "text-blue" : ""}`}>{c.letter}</span>
                  <span className="flex-1 text-sm font-medium leading-tight">{c.label}</span>
                  <span aria-hidden className="label">{String(counts[c.id]).padStart(2, "0")}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="label mt-6 text-ink/50" aria-live="polite">{Math.round(progress * 100)}% explored</p>
    </nav>
  );
}
