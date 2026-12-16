"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Database, LayoutTemplate, Server, Sparkles, Workflow, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { useReducedMotion } from "@/lib/useReducedMotion";

const icons: Record<string, React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>> = {
  layout: LayoutTemplate, server: Server, database: Database, sparkles: Sparkles, workflow: Workflow, wrench: Wrench,
};
const tint = ["bg-blue", "bg-rose", "bg-sage", "bg-blue", "bg-rose", "bg-sage"];

export function Skills() {
  const [active, setActive] = useState(skillGroups[0].id);
  const reduced = useReducedMotion();
  const group = skillGroups.find((g) => g.id === active)!;
  const idx = skillGroups.indexOf(group);

  return (
    <section id="skills" className="border-y border-ink bg-beige/30 px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <p className="label mb-4">Technical skills</p>
        <Reveal as="h2" className="font-display text-[15vw] uppercase leading-[0.88] md:text-[9vw]">The toolkit</Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div role="tablist" aria-label="Skill groups" aria-orientation="vertical" className="lg:col-span-4">
            {skillGroups.map((g, i) => {
              const Icon = icons[g.icon];
              const on = g.id === active;
              return (
                <button
                  key={g.id}
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={on}
                  aria-controls="skills-panel"
                  type="button"
                  onClick={() => setActive(g.id)}
                  onMouseEnter={() => setActive(g.id)}
                  className={`flex w-full items-center gap-4 border-t border-ink py-4 text-left transition-all last:border-b ${on ? "pl-4" : "opacity-50 hover:opacity-100"}`}
                >
                  <span className="label w-6 text-ink/50">0{i + 1}</span>
                  <span className="flex-1 font-display text-3xl uppercase md:text-4xl">{g.label}</span>
                  <Icon size={18} aria-hidden />
                  <span className="label w-6 text-right">{g.skills.length}</span>
                </button>
              );
            })}
          </div>

          <div
            id="skills-panel" role="tabpanel" aria-labelledby={`tab-${active}`}
            className="min-h-[22rem] lg:col-span-8"
          >
            <ul key={active} className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              {group.skills.map((s, i) => (
                <motion.li
                  key={s}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display uppercase leading-[1.05] ${i % 3 === 0 ? "text-6xl md:text-8xl" : i % 3 === 1 ? "outline-text text-5xl md:text-7xl" : "text-4xl md:text-6xl"}`}
                >
                  {s}
                  {i === 0 && <span aria-hidden className={`ml-2 inline-block h-3 w-3 align-top ${tint[idx]}`} />}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
