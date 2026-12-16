/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";

/**
 * Shows /photo.png when it exists in /public, otherwise a beige silhouette frame.
 * Drop your photo at public/photo.png to replace every slot at once.
 */
export function PhotoSlot({ className = "", label = "Your photo here" }: { className?: string; label?: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-beige ${className}`}>
      {!missing ? (
        <img
          src="/photo.png"
          alt="Preethika Miryala"
          className="h-full w-full object-cover object-top"
          onError={() => setMissing(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-end" role="img" aria-label="Photo placeholder">
          <svg viewBox="0 0 100 120" className="h-[85%] w-auto text-ink/15" fill="currentColor" aria-hidden>
            <circle cx="50" cy="38" r="22" />
            <path d="M6 120c0-30 20-48 44-48s44 18 44 48z" />
          </svg>
          <span className="label absolute bottom-3 left-3 text-ink/60">{label}</span>
        </div>
      )}
    </div>
  );
}
