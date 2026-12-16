"use client";
import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { site } from "@/data/site";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Magnetic } from "@/components/ui/Magnetic";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Per-letter tilt (deg) and vertical nudge (em) — fixed so the composition is art-directed, not random.
const L1 = [
  [-6, 0.02], [4, -0.06], [-3, 0.05], [7, -0.03], [-5, 0.06], [3, -0.05], [-7, 0.02], [5, -0.04], [-2, 0.04],
];
const L2 = [
  [5, 0.03], [-4, -0.05], [6, 0.04], [-6, -0.02], [3, 0.06], [-5, -0.04], [7, 0.01],
];

function Word({ text, spec, base }: { text: string; spec: number[][]; base: number }) {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden className="flex font-hero text-[13.4vw] uppercase leading-[0.85] tracking-[-0.03em] min-[1700px]:text-[230px]">
      {text.split("").map((ch, i) => {
        const [rot, y] = spec[i];
        return (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block"
            initial={reduced ? false : { y: "70%", opacity: 0, rotate: 0 }}
            animate={{ y: `${y * 100}%`, opacity: 1, rotate: rot }}
            transition={{ duration: 1, delay: base + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            {ch}
          </motion.span>
        );
      })}
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 16 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col px-5 pb-8 pt-20 md:px-10">
      <div className="label flex items-start justify-between">
        <motion.span {...fade(0.2)}>Portfolio 2026</motion.span>
        <motion.span {...fade(0.3)} className="text-right">
          Computer Science
        </motion.span>
      </div>

      <h1 className="sr-only">Preethika Miryala</h1>
      <div className="relative my-auto py-6">
        <motion.span
          {...fade(0.9)}
          aria-hidden
          className="absolute -top-[2vw] right-0 z-30 font-display text-[9vw] leading-none text-beige md:-top-6 md:text-[10vw]"
        >
          &rsquo;26
        </motion.span>

        <div className="relative z-10">
          <Word text="PREETHIKA" spec={L1} base={0.1} />
        </div>

        <motion.div
          {...fade(0.6)}
          className="absolute left-[44%] top-1/2 z-0 w-[36vw] max-w-[430px] -translate-y-[50%] md:left-[50%] md:w-[24vw]"
        >
          <PhotoSlot className="aspect-[3/4] w-full" />
        </motion.div>

        <div className="relative z-20 -mt-[1.2vw] pl-[6vw] md:pl-[10vw]">
          <Word text="MIRYALA" spec={L2} base={0.45} />
        </div>
      </div>

      <div className="grid gap-6 border-t border-ink/20 pt-5 md:grid-cols-12 md:items-end">
        <motion.p {...fade(1.1)} className="text-lg leading-snug md:col-span-5 md:text-xl">
          {site.intro}
        </motion.p>

        <motion.div {...fade(1.2)} className="flex flex-wrap gap-3 md:col-span-4 md:col-start-7">
          <Magnetic>
            <a
              href="#internship"
              className="label inline-flex items-center gap-2 bg-ink px-5 py-3.5 text-ivory transition-colors hover:bg-blue"
            >
              Explore my work <ArrowDownRight size={14} aria-hidden />
            </a>
          </Magnetic>
          <Magnetic>
            <ResumeButton className="label inline-flex items-center gap-2 border border-ink px-5 py-3.5 transition-colors hover:bg-ink hover:text-ivory">
              Download resume <Download size={14} aria-hidden />
            </ResumeButton>
          </Magnetic>
        </motion.div>

        <motion.div {...fade(1.3)} className="label space-y-1 md:col-span-2 md:text-right">
          <p>Software Development / AI / Automation</p>
          <p className="text-ink/60">Hyderabad, India</p>
        </motion.div>
      </div>

      <motion.div {...fade(1.5)} className="label absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-3 text-ink/50 [writing-mode:vertical-rl] md:flex" aria-hidden>
        <span>Scroll</span>
        <span className="block h-10 w-px animate-pulse bg-ink/50" />
      </motion.div>
    </section>
  );
}
