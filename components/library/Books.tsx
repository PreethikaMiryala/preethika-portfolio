"use client";
import type { Book } from "@/data/shelf";
import { layoutBay } from "@/data/shelf";
import {
  LOWER_FLOOR, LOWER_LEFT_X, LOWER_RIGHT_X, UPPER_FLOOR, UPPER_LEFT_X, UPPER_RIGHT_X,
  lowerLeft, lowerRight, upperLeftAfter, upperLeftBefore, type Decor,
} from "./layout";

type Props = {
  books: Book[];
  lamp: boolean;
  hovered: string | null;
  onHover: (id: string | null, rect: DOMRect | null) => void;
  onOpen: (id: string) => void;
};

function DecorBook({ d, x, floor }: { d: Decor; x: number; floor: number }) {
  const y = floor - d.h;
  return (
    <g transform={d.lean ? `rotate(${d.lean} ${x + d.w} ${floor})` : undefined}>
      <rect x={x} y={y} width={d.w} height={d.h} fill={d.c} />
      <rect x={x} y={y} width={3} height={d.h} fill="#fff" opacity="0.1" />
      <rect x={x + d.w - 4} y={y} width={4} height={d.h} fill="#000" opacity="0.22" />
      <rect x={x} y={y} width={d.w} height={3} fill="#fff" opacity="0.1" />
      <line x1={x + 2} x2={x + d.w - 2} y1={y + 26} y2={y + 26} stroke="#c9a35f" strokeWidth="1.2" opacity="0.55" />
      <line x1={x + 2} x2={x + d.w - 2} y1={y + 32} y2={y + 32} stroke="#c9a35f" strokeWidth="0.8" opacity="0.4" />
      <line x1={x + 2} x2={x + d.w - 2} y1={floor - 30} y2={floor - 30} stroke="#c9a35f" strokeWidth="1.2" opacity="0.5" />
      <rect x={x + d.w / 2 - 3} y={y + d.h / 2 - 3} width="6" height="6" fill="#c9a35f" opacity="0.5" transform={`rotate(45 ${x + d.w / 2} ${y + d.h / 2})`} />
    </g>
  );
}

function Spine({ b, index }: { b: Book; index: number }) {
  const { w, h, color, ink } = b.look;
  const fat = b.kind === "internship";
  const title = b.title.toUpperCase();
  const size = fat ? 24 : w >= 36 ? 17 : title.length > 9 ? 13 : 15;
  return (
    <g>
      <rect width={w} height={h} fill={color} />
      <rect width={3} height={h} fill="#fff" opacity="0.16" />
      <rect x={w - 5} width={5} height={h} fill="#000" opacity="0.2" />
      <rect width={w} height={4} fill="#fff" opacity="0.14" />
      <rect y={h - 5} width={w} height={5} fill="#000" opacity="0.18" />
      {fat && (
        <>
          <rect x={6} y={16} width={w - 12} height={3} fill={ink} opacity="0.85" />
          <rect x={6} y={23} width={w - 12} height={1.5} fill={ink} opacity="0.7" />
          <rect x={6} y={h - 24} width={w - 12} height={3} fill={ink} opacity="0.85" />
          <rect x={6} y={h - 31} width={w - 12} height={1.5} fill={ink} opacity="0.7" />
        </>
      )}
      <g fill={ink}>
        {!fat && <text x={w / 2} y={16} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" opacity="0.9">{String(index + 1).padStart(2, "0")}</text>}
        <text transform={`translate(${fat ? w / 2 + 8 : w / 2 + size * 0.34},${fat ? 46 : 28}) rotate(90)`} fontFamily="var(--font-display)" fontSize={size} letterSpacing="1.4">
          {title}
        </text>
        <text transform={`translate(${w / 2 + 3},${h - (fat ? 40 : 18)}) rotate(90)`} textAnchor="end" fontFamily="var(--font-mono)" fontSize={fat ? 8.5 : 6.5} opacity="0.75" letterSpacing="0.8">
          {fat ? "QUIKLEE" : b.subtitle.toUpperCase().slice(0, 18)}
        </text>
      </g>
    </g>
  );
}

export function Books({ books, hovered, onHover, onOpen }: Props) {
  // Required sections first, the internship last, so it sits at the end of the shelf.
  const content = [...books.filter((b) => b.kind !== "project" && b.kind !== "internship"), ...books.filter((b) => b.kind === "internship")];
  const projects = books.filter((b) => b.kind === "project");

  const upperItems = [...upperLeftBefore.map((d) => ({ d })), ...content.map((b) => ({ b })), ...upperLeftAfter.map((d) => ({ d }))];
  const upperXs = layoutBay(upperItems.map((i) => ({ w: "b" in i ? i.b!.look.w : i.d!.w })), UPPER_LEFT_X, 2);
  const projXs = layoutBay(projects.map((p) => ({ w: p.look.w })), UPPER_RIGHT_X, 4);
  const llXs = layoutBay(lowerLeft, LOWER_LEFT_X, 2);
  const lrXs = layoutBay(lowerRight, LOWER_RIGHT_X, 2);

  const interactive = (b: Book, x: number, i: number) => (
    <g key={b.id} data-book={b.id} transform={`translate(${x},${UPPER_FLOOR - b.look.h})`}>
      <g
        className="book-inner" data-hover={hovered === b.id}
        role="button" tabIndex={0} aria-label={`Open the ${b.title} book. ${b.subtitle}`}
        onPointerEnter={(e) => onHover(b.id, e.currentTarget.getBoundingClientRect())}
        onPointerLeave={() => onHover(null, null)}
        onFocus={(e) => onHover(b.id, e.currentTarget.getBoundingClientRect())}
        onBlur={() => onHover(null, null)}
        onClick={() => onOpen(b.id)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen(b.id))}
      >
        <rect width={b.look.w} height={b.look.h} fill="transparent" />
        <Spine b={b} index={i} />
      </g>
    </g>
  );

  let ci = 0;
  return (
    <g>
      {upperItems.map((it, i) =>
        "b" in it ? interactive(it.b!, upperXs[i], ci++) : <DecorBook key={`u${i}`} d={it.d!} x={upperXs[i]} floor={UPPER_FLOOR} />,
      )}
      {projects.map((p, i) => interactive(p, projXs[i], ci++))}

      {/* small things in the upper right bay */}
      <g>
        <rect x="1040" y="478" width="92" height="9" fill="#6b3a2c" /><rect x="1036" y="487" width="96" height="9" fill="#2f4a3d" /><rect x="1042" y="496" width="90" height="9" fill="#4b4f6b" />
        <circle cx="1086" cy="462" r="16" fill="#efe6d2" /><circle cx="1081" cy="457" r="5" fill="#fff" opacity="0.5" />
      </g>

      {lowerLeft.map((d, i) => <DecorBook key={`l${i}`} d={d} x={llXs[i]} floor={LOWER_FLOOR} />)}
      {lowerRight.map((d, i) => <DecorBook key={`r${i}`} d={d} x={lrXs[i]} floor={LOWER_FLOOR} />)}
      <g>
        <rect x="1030" y="742" width="104" height="73" fill="#d9ccae" />
        <rect x="1026" y="734" width="112" height="14" fill="#e6dac0" />
        <rect x="1060" y="772" width="44" height="18" fill="#b79a5c" opacity="0.8" />
      </g>
    </g>
  );
}
