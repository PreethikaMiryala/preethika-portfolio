import type { CategoryId, Task } from "@/data/types";

/** Tasks whose primary category or extra tags match the filter, in original order. */
export function filterTasks(all: Task[], filter: "all" | CategoryId): Task[] {
  if (filter === "all") return all;
  return all.filter((t) => t.category === filter || t.tags.includes(filter));
}

/** Number of tasks per primary category. */
export function countByCategory(all: Task[]): Record<CategoryId, number> {
  const out: Record<CategoryId, number> = {
    easyecom: 0, fynd: 0, api: 0, automation: 0, dashboards: 0, support: 0, training: 0,
  };
  for (const t of all) out[t.category] += 1;
  return out;
}
