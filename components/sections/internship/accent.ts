import type { CategoryId } from "@/data/types";

/** Tailwind background class per category — muted palette only. */
export const accentBg: Record<CategoryId, string> = {
  easyecom: "bg-blue",
  fynd: "bg-rose",
  api: "bg-sage",
  automation: "bg-blue",
  dashboards: "bg-beige",
  support: "bg-rose",
  training: "bg-beige",
};

/** Softer tint for media placeholders (full class names so Tailwind can see them). */
export const accentSoft: Record<CategoryId, string> = {
  easyecom: "bg-blue/50",
  fynd: "bg-rose/50",
  api: "bg-sage/50",
  automation: "bg-blue/50",
  dashboards: "bg-beige/80",
  support: "bg-rose/50",
  training: "bg-beige/80",
};
