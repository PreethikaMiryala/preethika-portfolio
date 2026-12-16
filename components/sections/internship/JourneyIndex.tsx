"use client";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  { n: "01", label: "Company", href: "#int-company", pos: "left-[3%] top-[2%]" },
  { n: "02", label: "Platforms", href: "#int-platforms", pos: "left-[22%] top-[58%]" },
  { n: "03", label: "Tasks", href: "#int-tasks", pos: "left-[46%] top-[0%]" },
  { n: "04", label: "Automation", href: "#int-tasks", pos: "left-[62%] top-[58%]", filter: "automation" },
  { n: "05", label: "Learnings", href: "#int-learnings", pos: "left-[84%] top-[2%]", filter: "all" },
];

export function JourneyIndex() {
  return (
    <nav aria-label="Internship contents" className="px-5 py-20 md:px-10 md:py-28">
      <div className="relative mx-auto h-[56vw] max-h-[520px] min-h-[260px] max-w-[1500px]">
        <Reveal variant="fade" className="absolute inset-x-0 bottom-0 select-none text-center">
          <span aria-hidden className="outline-text block font-display text-[26vw] uppercase leading-[0.8] min-[1500px]:text-[390px]">
            Content
          </span>
        </Reveal>
        {items.map((it) => (
          <a
            key={it.n}
            href={it.href}
            onClick={() => {
              if (it.filter) window.dispatchEvent(new CustomEvent("archive-filter", { detail: it.filter }));
            }}
            className={`group absolute ${it.pos} z-10 block`}
          >
            <span className="block font-display text-[10vw] leading-none text-beige transition-colors duration-300 group-hover:text-ink md:text-[7vw]">
              {it.n}
            </span>
            <span className="label block border-t border-ink bg-ivory/80 pt-1 group-hover:text-blue">{it.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
