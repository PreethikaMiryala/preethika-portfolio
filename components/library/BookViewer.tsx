"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Book } from "@/data/shelf";
import { PageView } from "./PageView";

type Props = {
  book: Book;
  page: number;
  wide: boolean;
  vw: number;
  vh: number;
  onTurn: (dir: 1 | -1) => void;
  onClose: () => void;
};

const PAPER = "bg-[#f4ecda]";

function PageSlot({ book, index, side }: { book: Book; index: number; side: "left" | "right" | "single" }) {
  const page = book.pages[index];
  const origin = side === "left" ? "right center" : "left center";
  return (
    <div className={`relative h-full flex-1 ${PAPER} ${side === "left" ? "shadow-[inset_-18px_0_20px_-18px_rgba(40,25,10,0.45)]" : side === "right" ? "shadow-[inset_18px_0_20px_-18px_rgba(40,25,10,0.45)]" : ""}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          className="h-full"
          style={{ transformOrigin: origin }}
          initial={{ opacity: 0, rotateY: side === "left" ? -14 : 14 }}
          animate={{ opacity: 1, rotateY: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {page ? <PageView page={page} number={index + 1} /> : <div className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#2a2119]/35">· the end ·</div>}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function BookViewer({ book, page, wide, vw, vh, onTurn, onClose }: Props) {
  const [opened, setOpened] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const bookW = wide ? Math.min(vw * 0.94, 1000) : Math.min(vw * 0.94, 440);
  const bookH = Math.min(vh * (wide ? 0.78 : 0.76), 620);
  const pageW = wide ? bookW / 2 : bookW;
  const step = wide ? 2 : 1;
  const total = book.pages.length;
  const last = Math.max(0, total - 1);
  const atStart = page <= 0;
  const atEnd = page + step > last;

  useEffect(() => {
    const t = setTimeout(() => setOpened(true), 650);
    closeRef.current?.focus();
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onTurn(1);
      if (e.key === "ArrowLeft") onTurn(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onTurn]);

  const { color, ink } = book.look;
  const coverShown = page === 0;
  const range = wide ? `${page + 1}–${Math.min(total, page + 2)}` : `${page + 1}`;

  return (
    <motion.div
      role="dialog" aria-modal="true" aria-label={`${book.title} book`}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-[#080604]/72 px-3"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{ width: bookW, height: bookH, perspective: 2400 }}>
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
          initial={{ x: wide ? pageW / 2 : 0, scale: 0.6, opacity: 0 }}
          animate={{ x: wide && !opened ? pageW / 2 : 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* the pages, revealed once the cover swings open */}
          <div className="absolute inset-0 flex shadow-[0_18px_50px_rgba(0,0,0,0.55)]" style={{ opacity: opened ? 1 : 0, transition: "opacity 0.2s 0.25s" }}>
            {wide ? (<><PageSlot book={book} index={page} side="left" /><PageSlot book={book} index={page + 1} side="right" /></>) : <PageSlot book={book} index={page} side="single" />}
            {total > 4 && <div aria-hidden className="absolute -right-1.5 top-1 h-[calc(100%-8px)] w-1.5 bg-[#e3d9c2]" />}
          </div>

          {/* the cover: front is the cover art, back is the first page */}
          <motion.div
            className="absolute right-0 top-0 h-full"
            style={{ width: pageW, transformOrigin: "left center", transformStyle: "preserve-3d", pointerEvents: opened ? "none" : "auto" }}
            initial={{ rotateY: -28 }}
            animate={{ rotateY: opened ? -180 : 0, opacity: opened && !coverShown ? 0 : 1 }}
            transition={{ rotateY: { duration: 0.95, ease: [0.5, 0, 0.2, 1] }, opacity: { duration: 0.2 } }}
          >
            <div className="absolute inset-0 flex flex-col justify-between p-7 shadow-[inset_8px_0_14px_rgba(0,0,0,0.25)]" style={{ background: color, color: ink, backfaceVisibility: "hidden" }}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-80">Preethika Miryala · Portfolio 2026</p>
              <div>
                <div className="mb-4 h-px w-16" style={{ background: ink, opacity: 0.7 }} />
                <h2 className="font-display text-[44px] uppercase leading-[0.95]">{book.title}</h2>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">{book.subtitle}</p>
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-60">Interaction · Library</p>
            </div>
            <div className={`absolute inset-0 ${PAPER}`} style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
              {wide && book.pages[0] && <PageView page={book.pages[0]} number={1} />}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4ecda]/80" style={{ opacity: opened ? 1 : 0, transition: "opacity 0.3s 0.5s" }}>
        <button type="button" onClick={() => onTurn(-1)} disabled={atStart} aria-label="Previous pages" className="flex h-8 w-8 items-center justify-center border border-[#f4ecda]/40 disabled:opacity-30"><ChevronLeft size={15} aria-hidden /></button>
        <span aria-live="polite">Pages {range} of {total}</span>
        <button type="button" onClick={() => onTurn(1)} disabled={atEnd} aria-label="Next pages" className="flex h-8 w-8 items-center justify-center border border-[#f4ecda]/40 disabled:opacity-30"><ChevronRight size={15} aria-hidden /></button>
        <button ref={closeRef} type="button" onClick={onClose} className="ml-3 flex h-8 items-center gap-1.5 border border-[#f4ecda]/40 px-3 hover:bg-[#f4ecda] hover:text-[#17120e]"><X size={13} aria-hidden /> Close</button>
      </div>
    </motion.div>
  );
}
