import { Reveal } from "@/components/ui/Reveal";
import { certification as c } from "@/data/education";

export function Certification() {
  return (
    <section id="certification" className="bg-ink px-5 py-24 text-ivory md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <p className="label mb-4 text-beige">Certification</p>
        <div className="relative border border-ivory/40 p-2 md:p-3">
          <div className="border border-ivory/20 p-6 md:p-14">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <p className="label text-beige">{c.issuer}</p>
              <p className="label text-beige">{c.dates}</p>
            </div>
            <Reveal as="h2" className="mt-6 font-display text-[22vw] uppercase leading-[0.85] md:text-[13vw]">{c.title}</Reveal>
            <div className="mt-14 grid gap-px bg-ivory/20 md:grid-cols-3">
              {c.areas.map((a) => (
                <article key={a.n} className="bg-ink p-6 md:p-8">
                  <span className="font-display text-5xl text-rose">{a.n}</span>
                  <h3 className="mt-4 font-display text-2xl uppercase leading-tight md:text-3xl">{a.title}</h3>
                  <p className="mt-3 leading-relaxed text-ivory/75">{a.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
