"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { site } from "@/data/site";

const socials = [
  ["LinkedIn", site.links.linkedin],
  ["GitHub", site.links.github],
  ["Medium", site.links.medium],
  ["Website", site.links.website],
] as const;

export function Contact() {
  const [copied, setCopied] = useState<"yes" | "no" | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
    setTimeout(() => setCopied(null), 2200);
  };

  return (
    <section id="contact" className="px-5 pb-10 pt-24 md:px-10 md:pt-36">
      <div className="mx-auto max-w-[1500px]">
        <p className="label mb-4">Contact</p>
        <h2 className="font-display uppercase leading-[0.88]">
          <Reveal as="span" className="text-[14vw] md:text-[10vw]">Have an idea?</Reveal>
          <Reveal as="span" delay={0.1} className="outline-text text-[14vw] md:text-[10vw]">Let&rsquo;s make it real.</Reveal>
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <a
              href={`mailto:${site.email}`}
              className="group block break-all font-display text-[7.4vw] leading-none underline decoration-1 underline-offset-8 transition-colors hover:text-blue md:text-[3.6vw]"
            >
              {site.email}
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="label inline-flex items-center gap-2 bg-ink px-5 py-3.5 text-ivory hover:bg-blue">
                  <Mail size={14} aria-hidden /> Send an email
                </a>
              </Magnetic>
              <button type="button" onClick={copy} className="label inline-flex items-center gap-2 border border-ink px-5 py-3.5 hover:bg-ink hover:text-ivory">
                {copied === "yes" ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                {copied === "yes" ? "Copied" : copied === "no" ? "Copy failed — select the email above" : "Copy email"}
              </button>
              <span className="sr-only" role="status">{copied === "yes" ? "Email copied" : ""}</span>
            </div>
          </div>

          <div className="space-y-6 md:col-span-4 md:col-start-9">
            <p className="flex items-center gap-3 text-lg">
              <Phone size={16} aria-hidden />
              <a href={`tel:${site.phone}`} className="hover:underline">{site.phone}</a>
            </p>
            <p className="flex items-center gap-3 text-lg"><MapPin size={16} aria-hidden />{site.location}</p>
            <ul className="border-t border-ink">
              {socials.map(([name, href]) => (
                <li key={name} className="border-b border-ink/25">
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-3 font-display text-3xl uppercase">
                    {name}
                    <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="label mt-24 flex flex-wrap justify-between gap-2 border-t border-ink pt-4 text-ink/60">
          <span>&copy; 2026 {site.name}</span>
          <span>{site.location}</span>
          <a href="#top" className="hover:text-ink">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
