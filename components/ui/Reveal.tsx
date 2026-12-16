"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Props = {
  children: React.ReactNode;
  as?: "div" | "span" | "h1" | "h2" | "h3" | "p";
  delay?: number;
  className?: string;
  /** "mask" slides text up from behind a clipped line; "fade" is a gentle rise. */
  variant?: "mask" | "fade";
};

export function Reveal({ children, as = "div", delay = 0, className = "", variant = "mask" }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // Observe the clipping wrapper, not the translated child: a child pushed outside an
  // overflow-hidden parent never counts as intersecting.
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const Tag = motion[as];
  if (variant === "mask") {
    const Outer = as === "span" ? "span" : "div";
    return (
      <Outer ref={ref as never} className={`block overflow-hidden ${className}`}>
        <Tag
          className="block"
          initial={reduced ? false : { y: "105%" }}
          animate={{ y: reduced || inView ? 0 : "105%" }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </Tag>
      </Outer>
    );
  }
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
