"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("scroll-lock", stop);
    window.addEventListener("scroll-unlock", start);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      window.removeEventListener("scroll-lock", stop);
      window.removeEventListener("scroll-unlock", start);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  // reducedMotion="user" makes every Framer Motion animation honour the OS setting.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
