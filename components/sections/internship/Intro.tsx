import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/internship";

export function Intro() {
  return (
    <div id="internship" className="px-5 pt-24 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1700px]">
        <div className="label flex flex-wrap items-center justify-between gap-2 border-b border-ink pb-3">
          <span>{company.name}</span>
          <span>{company.role}</span>
          <span>{company.duration}</span>
        </div>

        <h2 className="mt-8 font-display uppercase leading-[1]" aria-label="My internship journey">
          <Reveal as="span" className="text-[17vw] md:text-[12vw]">My</Reveal>
          <Reveal as="span" delay={0.08} className="text-[17vw] md:text-[12vw]">Internship</Reveal>
          <Reveal as="span" delay={0.16} className="outline-text text-[17vw] md:text-[12vw]">Journey</Reveal>
        </h2>

        <Reveal variant="fade" as="p" className="mt-10 max-w-2xl text-2xl leading-snug md:ml-[40%] md:text-3xl">
          {company.intro}
        </Reveal>
      </div>
    </div>
  );
}
