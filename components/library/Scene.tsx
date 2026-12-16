"use client";
import type { Book } from "@/data/shelf";
import { Books } from "./Books";
import { Room } from "./Room";
import { viewBoxFor } from "./layout";

type Props = {
  books: Book[];
  lamp: boolean;
  hovered: string | null;
  aspect: number;
  onToggleLamp: () => void;
  onHover: (id: string | null, rect: DOMRect | null) => void;
  onOpen: (id: string) => void;
};

/** The whole room as one SVG, plus the lighting that fades in when the lamp is on. */
export function Scene({ books, lamp, hovered, aspect, onToggleLamp, onHover, onOpen }: Props) {
  const vb = viewBoxFor(aspect);
  return (
    <svg viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} preserveAspectRatio="xMidYMid meet" className="block h-full w-full" role="group" aria-label="A bookshelf. Each book opens a part of the portfolio.">
      <defs>
        <radialGradient id="glow" cx="800" cy="118" r="760" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffe1a8" stopOpacity="0.7" />
          <stop offset="0.35" stopColor="#ffbd6a" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffbd6a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Room lamp={lamp} onToggleLamp={onToggleLamp} />
      <Books books={books} lamp={lamp} hovered={hovered} onHover={onHover} onOpen={onOpen} />
      {/* darkness when the lamp is off, warm light when it is on; neither blocks clicks */}
      <rect x="-400" y="0" width="2400" height="900" fill="#070504" style={{ opacity: lamp ? 0.08 : 0.68, transition: "opacity 0.9s ease", pointerEvents: "none" }} />
      <rect x="-400" y="0" width="2400" height="900" fill="url(#glow)" style={{ opacity: lamp ? 1 : 0, transition: "opacity 0.9s ease", pointerEvents: "none" }} />
    </svg>
  );
}
