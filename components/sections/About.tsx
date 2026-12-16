import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { education } from "@/data/education";

const paragraphs = [
  "I'm Preethika Miryala, a Computer Science student interested in software engineering, artificial intelligence and building practical technology solutions.",
  "I enjoy understanding how systems work, solving technical problems, integrating APIs and turning repetitive workflows into automated processes.",
  "My experience in product support has exposed me to real-world business operations, platform integrations, API testing, inventory workflows and automation.",
  "I'm continuously learning, experimenting and building.",
];

export function About() {
  return (
    <section id="about" className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
        {/* ID card on a lanyard */}
        <div className="relative flex justify-center lg:col-span-5 lg:justify-start lg:pl-[6%]">
          <div className="swing-on-hover relative w-[260px] md:w-[300px]" data-cursor>
            <svg viewBox="0 0 60 160" className="absolute -top-36 left-1/2 h-40 w-14 -translate-x-1/2 text-ink/15" aria-hidden>
              <path d="M10 0 L26 150 M50 0 L34 150" stroke="currentColor" strokeWidth="9" fill="none" />
            </svg>
            <div className="mx-auto mb-[-6px] h-5 w-10 rounded-sm border border-ink/40 bg-ivory" />
            <div className="border border-ink/40 bg-ivory p-3 shadow-[8px_8px_0_0_rgba(17,17,17,0.08)]">
              <PhotoSlot className="aspect-[3/4] w-full" />
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="font-display text-2xl uppercase leading-none">Preethika Miryala</p>
                  <p className="label mt-1 text-ink/60">B.Sc. Computer Science</p>
                </div>
                <span className="label text-ink/40">ID 26</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal as="h2" className="font-display text-[15vw] uppercase leading-[0.88] md:text-[9vw] lg:text-[7.5vw]">
            A little
          </Reveal>
          <Reveal as="h2" delay={0.08} className="font-display text-[15vw] uppercase leading-[0.88] md:text-[9vw] lg:text-[7.5vw]">
            about <span className="text-blue">me.</span>
          </Reveal>

          <div className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed md:text-xl">
            {paragraphs.map((p, i) => (
              <Reveal key={i} variant="fade" delay={i * 0.06} as="p" className={i === 0 ? "text-2xl leading-snug md:text-3xl" : ""}>
                {p}
              </Reveal>
            ))}
          </div>

          <dl className="mt-14 grid grid-cols-2 border-t border-ink md:grid-cols-3">
            {[
              ["Degree", "B.Sc. Computer Science"],
              ["Institution", "BITS Pilani – NxtWave of Innovation in Advanced Technologies"],
              ["GPA", null],
              ["Years", "2024–2027"],
              ["Based in", education.location],
            ].map(([k, v]) => (
              <div key={k as string} className="border-b border-ink/20 py-4 pr-4">
                <dt className="label text-ink/50">{k}</dt>
                <dd className={`mt-1 ${k === "GPA" ? "font-display text-5xl" : "text-base font-medium"}`}>
                  {k === "GPA" ? <Counter to={education.gpa} decimals={2} /> : v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
