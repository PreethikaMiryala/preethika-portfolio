"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Counts up to `to` when scrolled into view; shows the final value immediately under reduced motion. */
export function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [v, setV] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduced, to]);

  return (
    <span ref={ref} aria-label={to.toFixed(decimals)}>
      <span aria-hidden>{(reduced ? to : v).toFixed(decimals)}</span>
    </span>
  );
}
