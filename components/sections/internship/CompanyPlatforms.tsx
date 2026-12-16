import { Reveal } from "@/components/ui/Reveal";
import { company, platforms, tasks } from "@/data/internship";

const count = (p: string) => tasks.filter((t) => t.kind === "work" && t.tools.some((x) => x.toLowerCase().startsWith(p.toLowerCase()))).length;

export function CompanyPlatforms() {
  return (
    <>
      <section id="int-company" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-8 md:grid-cols-12">
          <p className="label md:col-span-2">01 — Company</p>
          <div className="md:col-span-6">
            <Reveal as="h3" className="font-display text-7xl uppercase leading-[0.9] md:text-9xl">
              {company.name}
            </Reveal>
          </div>
          <dl className="grid grid-cols-2 gap-6 md:col-span-4">
            <div>
              <dt className="label text-ink/50">Role</dt>
              <dd className="mt-1 text-xl font-medium">{company.role}</dd>
            </div>
            <div>
              <dt className="label text-ink/50">Duration</dt>
              <dd className="mt-1 text-xl font-medium">{company.duration}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="int-platforms" className="scroll-mt-20 border-y border-ink bg-beige/40 py-14">
        <div className="mx-auto mb-8 max-w-[1500px] px-5 md:px-10">
          <p className="label">02 — Platforms &amp; tools</p>
        </div>
        <ul className="no-scrollbar flex snap-x gap-0 overflow-x-auto px-5 md:px-10" data-lenis-prevent-wheel>
          {platforms.map((p, i) => (
            <li key={p} className="min-w-[70vw] snap-start border-l border-ink px-6 pb-4 md:min-w-[26vw]">
              <span className="label text-ink/50">0{i + 1}</span>
              <p className="font-display text-5xl uppercase md:text-7xl">{p}</p>
              <p className="label mt-3">{count(p)} {count(p) === 1 ? "task" : "tasks"} tagged</p>
            </li>
          ))}
          <li className="min-w-[10vw] border-l border-ink" aria-hidden />
        </ul>
      </section>
    </>
  );
}
