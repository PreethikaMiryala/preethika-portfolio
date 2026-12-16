"use client";
import { useEffect, type RefObject } from "react";

/**
 * Shared modal behaviour: Escape closes, Tab stays inside the dialog (even if focus was lost to <body>),
 * and page smooth-scrolling is paused while it is open.
 */
export function useDialog(ref: RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    window.dispatchEvent(new Event("scroll-lock"));
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !ref.current) return;
      const f = ref.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      const inside = ref.current.contains(document.activeElement);
      if (!inside || (e.shiftKey && document.activeElement === first)) {
        e.preventDefault();
        (e.shiftKey && inside ? last : first).focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      window.dispatchEvent(new Event("scroll-unlock"));
    };
  }, [ref, onClose]);
}
