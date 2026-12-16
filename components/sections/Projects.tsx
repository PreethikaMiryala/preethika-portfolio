"use client";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { isPlaceholder, projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { ProjectPanel } from "./ProjectPanel";

const bg = { blue: "bg-blue", beige: "bg-beige", sage: "bg-sage", rose: "bg-rose" } as const;
// Staggered heights give the row an editorial, uneven skyline on desktop.
const offsets = ["md:mt-0", "md:mt-16", "md:mt-6", "md:mt-24"];

const MIN_SLOTS = 4;
const COLORS: Project["color"][] = ["blue", "beige", "sage", "rose"];

export function Projects({ items: given = projects }: { items?: Project[] }) {
  // Always show at least four slots so the composition holds with few or no projects.
  const items = [...given];
  while (items.length < MIN_SLOTS) items.push({ id: `slot-${items.length}`, title: "Coming soon", color: COLORS[items.length % 4] });
  const [open, setOpen] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  return (
    <section id="projects" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <p className="label mb-4">Development work</p>
        <Reveal as="h2" className="font-display text-[15vw] uppercase leading-[0.88] md:text-[9vw]">Selected</Reveal>
        <Reveal as="h2" delay={0.08} className="outline-text font-display text-[15vw] uppercase leading-[0.88] md:text-[9vw]">Creations</Reveal>

        <ul className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {items.map((p, i) => {
            const empty = isPlaceholder(p);
            const num = String(i + 1);
            const inner = (
              <>
                <span className="label absolute left-3 top-3 z-10">{empty ? "Coming soon" : p.title}</span>
                {empty && <span aria-hidden className="absolute inset-3 top-10 border border-dashed border-ink/30" />}
                <span aria-hidden className="absolute -bottom-3 left-1/2 -translate-x-1/2 font-display text-[44vw] leading-[0.8] text-ivory transition-transform duration-500 group-hover:-translate-y-3 md:text-[17vw]">
                  {num}
                </span>
              </>
            );
            const cls = `group relative block aspect-[2/3] w-full overflow-hidden ${bg[p.color]}`;
            return (
              <li key={p.id} className={offsets[i % offsets.length]}>
                {empty ? (
                  <div className={cls}>{inner}</div>
                ) : (
                  <button
                    type="button"
                    className={`${cls} text-left`}
                    aria-label={`Open project ${num}: ${p.title}`}
                    onClick={(e) => { trigger.current = e.currentTarget; setOpen(p); }}
                  >
                    {inner}
                  </button>
                )}
                <p className="label mt-3 text-ink/60">{empty ? "Project to be added" : p.overview}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <ProjectPanel project={open} onClose={() => { setOpen(null); trigger.current?.focus(); }} />
    </section>
  );
}
