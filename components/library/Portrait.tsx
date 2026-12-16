"use client";
import { useEffect, useState } from "react";

/** A framed portrait on the wall. Shows /photo.png once it is added to /public; until then, a silhouette with a small plaque. */
export function Portrait({ x, y, lamp }: { x: number; y: number; lamp: boolean }) {
  const [state, setState] = useState<"unknown" | "ok" | "missing">("unknown");
  useEffect(() => {
    const probe = new window.Image();
    probe.onload = () => setState("ok");
    probe.onerror = () => setState("missing");
    probe.src = "/photo.png";
  }, []);
  const w = 132, h = 172;
  return (
    <g transform={`translate(${x},${y})`} role="img" aria-label={state === "ok" ? "Portrait of Preethika Miryala" : "Space reserved for a portrait"}>
      <line x1={w / 2} y1="-60" x2="14" y2="0" stroke="#b9b3a6" strokeWidth="1" opacity="0.6" />
      <line x1={w / 2} y1="-60" x2={w - 14} y2="0" stroke="#b9b3a6" strokeWidth="1" opacity="0.6" />
      <rect x="6" y="8" width={w} height={h} fill="#000" opacity="0.25" />
      <rect width={w} height={h} fill="#6b4129" />
      <rect x="2" y="2" width={w - 4} height={h - 4} fill="none" stroke="#c9a35f" strokeWidth="1.5" opacity="0.7" />
      <rect x="12" y="12" width={w - 24} height={h - 24} fill="#d9cdba" />
      {state === "ok" ? (
        <image href="/photo.png" x="12" y="12" width={w - 24} height={h - 24} preserveAspectRatio="xMidYMin slice" />
      ) : (
        <g fill="#2a2119" opacity="0.18">
          <circle cx={w / 2} cy="62" r="24" />
          <path d={`M${w / 2 - 46} ${h - 12}c0-34 20-50 46-50s46 16 46 50z`} />
        </g>
      )}
      <rect x="12" y="12" width={w - 24} height={h - 24} fill="#ffe1a8" opacity={lamp ? 0.08 : 0} style={{ transition: "opacity .9s" }} />
      {state === "missing" && (
        <g>
          <rect x={w / 2 - 38} y={h + 14} width="76" height="16" fill="#c9a35f" opacity="0.85" />
          <text x={w / 2} y={h + 25.5} textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" letterSpacing="1.2" fill="#2a2119">PHOTO SOON</text>
        </g>
      )}
    </g>
  );
}
