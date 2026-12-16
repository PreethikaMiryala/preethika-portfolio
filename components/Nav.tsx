"use client";
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { site } from "@/data/site";
import { ResumeButton } from "@/components/ui/ResumeButton";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-ink/15 bg-ivory/95" : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-[1800px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-display text-xl tracking-wide" aria-label="Preethika Miryala, back to top">
          P<span className="text-blue">.</span>M
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {site.nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="label group relative py-1">
                {n.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <ResumeButton className="label inline-flex items-center gap-2 border border-ink px-3 py-2 transition-colors hover:bg-ink hover:text-ivory">
              Resume <Download size={12} aria-hidden />
            </ResumeButton>
          </span>
          <button
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-14 flex flex-col justify-between bg-ivory px-5 pb-10 pt-8 lg:hidden">
          <ul>
            {site.nav.map((n, i) => (
              <li key={n.href} className="border-b border-ink/15">
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-display text-5xl uppercase"
                >
                  <span className="label text-ink/40">0{i + 1}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ResumeButton className="label inline-flex w-fit items-center gap-2 border border-ink px-4 py-3">
            Download resume <Download size={12} aria-hidden />
          </ResumeButton>
        </div>
      )}
    </header>
  );
}
