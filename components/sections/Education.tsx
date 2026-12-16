"use client";
import { useSyncExternalStore } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { education } from "@/data/education";

const START = new Date("2024-07-01").getTime();
const END = new Date("2027-08-31").getTime();

export function Education() {
  // Share of the degree elapsed, to two decimals; 0 on the server so the static HTML is date-independent.
  const pct = useSyncExternalStore(
    () => () => {},
    () => Math.round(Math.min(1, Math.max(0, (Date.now() - START) / (END - START))) * 100) / 100,
    () => 0,
  );

  return (
    <section id="education" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <p className="label mb-4">Education</p>
        <Reveal as="h2" className="font-display text-[15vw] uppercase leading-[0.88] md:text-[9vw]">2024 → 2027</Reveal>

        <div className="relative mt-16">
          <div className="relative h-px bg-ink">
            <span className="absolute -top-1.5 left-0 h-3 w-3 bg-ink" aria-hidden />
            <span className="absolute -top-1.5 right-0 h-3 w-3 border border-ink bg-ivory" aria-hidden />
            <span className="absolute -top-px left-0 h-[3px] -translate-y-px bg-blue" style={{ width: `${pct * 100}%` }} aria-hidden />
            <span className="absolute -top-8 -translate-x-1/2 text-center" style={{ left: `${pct * 100}%` }}>
              <span className="label bg-blue px-2 py-1">Now</span>
            </span>
          </div>
          <div className="label mt-4 flex justify-between">
            <span>{education.start}</span>
            <span>{education.end}</span>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <Reveal as="h3" variant="fade" className="font-display text-4xl uppercase leading-[0.98] md:text-6xl">
              {education.institution}
            </Reveal>
            <p className="mt-4 text-2xl">{education.degree}</p>
          </div>
          <div className="md:col-span-3 md:col-start-10">
            <p className="label text-ink/50">GPA</p>
            <p className="font-display text-8xl leading-none"><Counter to={education.gpa} decimals={2} /></p>
            <p className="label mt-3 text-ink/50">{education.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
