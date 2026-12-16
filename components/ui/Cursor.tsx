"use client";
import { useEffect, useRef } from "react";

/** Small ink dot + ring that follows the pointer. Fine pointers only, never under reduced motion. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    document.documentElement.classList.add("has-cursor");
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    const move = (e: PointerEvent) => {
      if (root.current) root.current.style.opacity = "1";
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      const t = e.target as HTMLElement | null;
      const hot = !!t?.closest("a,button,[data-cursor]");
      ring.current?.setAttribute("data-hot", hot ? "1" : "0");
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={root} aria-hidden style={{ opacity: 0 }} className="pointer-events-none fixed left-0 top-0 z-[200] hidden [@media(pointer:fine)]:block">
      <div ref={dot} className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-ink" />
      <div
        ref={ring}
        className="absolute -left-[18px] -top-[18px] h-9 w-9 rounded-full border border-ink transition-[width,height,margin,background] duration-200 data-[hot='1']:-left-7 data-[hot='1']:-top-7 data-[hot='1']:h-14 data-[hot='1']:w-14 data-[hot='1']:bg-beige/40"
      />
    </div>
  );
}
