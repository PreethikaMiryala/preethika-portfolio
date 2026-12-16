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
      <g fill="#ffe9b8" style={{ opacity: lamp ? 0.75 : 0, transition: "opacity 1s", pointerEvents: "none" }}><circle className="mote" cx="700" cy="200" r="1.8" style={{ animationDelay: "0s", animationDuration: "9s" }} /><circle className="mote" cx="840" cy="260" r="1.4" style={{ animationDelay: "2s", animationDuration: "11s" }} /><circle className="mote" cx="760" cy="340" r="1.6" style={{ animationDelay: "4s", animationDuration: "10s" }} /><circle className="mote" cx="900" cy="180" r="1.2" style={{ animationDelay: "1s", animationDuration: "12s" }} /><circle className="mote" cx="640" cy="300" r="1.5" style={{ animationDelay: "3s", animationDuration: "8s" }} /><circle className="mote" cx="820" cy="420" r="1.3" style={{ animationDelay: "5s", animationDuration: "13s" }} /><circle className="mote" cx="730" cy="120" r="1.1" style={{ animationDelay: "6s", animationDuration: "9s" }} /></g>
      {/* darkness when the lamp is off, warm light when it is on; neither blocks clicks */}
      <rect x="-400" y="0" width="2400" height="900" fill="#070504" style={{ opacity: lamp ? 0.08 : 0.68, transition: "opacity 0.9s ease", pointerEvents: "none" }} />
      <rect x="-400" y="0" width="2400" height="900" fill="url(#glow)" style={{ opacity: lamp ? 1 : 0, transition: "opacity 0.9s ease", pointerEvents: "none" }} />
    </svg>
  );
}
