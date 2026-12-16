"use client";
import { useSyncExternalStore } from "react";

type Viewport = { w: number; h: number };
const SERVER: Viewport = { w: 1440, h: 900 };
let current: Viewport = SERVER;

function subscribe(cb: () => void) {
  const on = () => {
    if (current.w !== window.innerWidth || current.h !== window.innerHeight) {
      current = { w: window.innerWidth, h: window.innerHeight };
      cb();
    }
  };
  on();
  window.addEventListener("resize", on);
  return () => window.removeEventListener("resize", on);
}

/** Window size; a stable object between resizes so it is safe as an external-store snapshot. */
export function useViewport(): Viewport {
  return useSyncExternalStore(subscribe, () => current, () => SERVER);
}
