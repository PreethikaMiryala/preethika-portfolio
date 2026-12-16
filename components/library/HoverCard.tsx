import type { Book } from "@/data/shelf";

/** Label that rises at the bottom of the room while a book is hovered, like the reference's book caption. */
export function HoverLabel({ book }: { book: Book }) {
  return (
    <div role="status" className="pointer-events-none absolute bottom-[12%] left-1/2 z-20 w-[min(88vw,360px)] -translate-x-1/2 text-center" style={{ animation: "labelIn .35s cubic-bezier(.22,1,.36,1)" }}>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f0d9a8]">{book.subtitle}</p>
      <h3 className="mt-1.5 font-display text-[30px] uppercase leading-none text-[#f4ecda]" style={{ textShadow: "0 2px 14px rgba(0,0,0,.7)" }}>{book.title}</h3>
      <p className="mx-auto mt-2 max-w-[300px] text-[13px] leading-snug text-[#f4ecda]/85" style={{ textShadow: "0 1px 10px rgba(0,0,0,.8)" }}>{book.blurb}</p>
    </div>
  );
}

/** Centre card shown after a click: the cover with an Open button. Open zooms into the book. */
export function BookPreview({ book, onOpen, onDismiss }: { book: Book; onOpen: () => void; onDismiss: () => void }) {
  const { color, ink } = book.look;
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#080604]/40" onClick={(e) => e.target === e.currentTarget && onDismiss()}>
      <div className="relative flex h-[min(62vh,440px)] w-[min(70vw,260px)] flex-col justify-between p-6 shadow-[0_30px_70px_rgba(0,0,0,.6)]" style={{ background: color, color: ink, animation: "previewIn .45s cubic-bezier(.22,1,.36,1)" }}>
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-80">Preethika Miryala · 2026</p>
        <div>
          <h2 className="font-display text-[40px] uppercase leading-[0.95]">{book.title}</h2>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">{book.subtitle}</p>
        </div>
        <button type="button" autoFocus onClick={onOpen} className="self-center rounded-full bg-[#f4ecda] px-7 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#17120e] shadow-lg transition-transform hover:scale-105">
          Open
        </button>
      </div>
    </div>
  );
}
