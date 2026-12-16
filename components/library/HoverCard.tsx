import type { Book } from "@/data/shelf";

/** Small preview card that appears above a hovered or focused book. */
export function HoverCard({ book, rect, vw }: { book: Book; rect: DOMRect; vw: number }) {
  const x = Math.min(vw - 150, Math.max(150, rect.left + rect.width / 2));
  const below = rect.top < 150;
  return (
    <div
      role="status"
      className="pointer-events-none fixed z-30 w-[260px] border border-[#f0d9a8]/25 bg-[#17120e]/92 p-3.5 text-[#f4ecda] shadow-xl"
      style={{ left: x, top: below ? rect.bottom + 12 : rect.top - 12, transform: `translate(-50%, ${below ? "0" : "-100%"})` }}
    >
      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#f0d9a8]/70">{book.subtitle}</p>
      <h3 className="mt-1 font-display text-[22px] uppercase leading-none">{book.title}</h3>
      <p className="mt-2 text-[12px] leading-snug text-[#f4ecda]/80">{book.blurb}</p>
      <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f0d9a8]">Click to open →</p>
    </div>
  );
}
