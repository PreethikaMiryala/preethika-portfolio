"use client";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useAnimationControls } from "framer-motion";
import { buildBooks } from "@/data/shelf";
import { initialScene, sceneReducer } from "@/lib/scene";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { Scene } from "./Scene";
import { BookPreview, HoverLabel } from "./HoverCard";
import { BookViewer } from "./BookViewer";
import { useViewport } from "./useViewport";

const ZOOM = { duration: 0.9, ease: [0.65, 0, 0.25, 1] as [number, number, number, number] };

export function Library() {
  const books = useMemo(() => buildBooks(), []);
  const [state, dispatch] = useReducer(sceneReducer, initialScene);
  const [hoverRect, setHoverRect] = useState<DOMRect | null>(null);
  const [viewer, setViewer] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const { w: vw, h: vh } = useViewport();
  const controls = useAnimationControls();
  const lastFocus = useRef<HTMLElement | null>(null);
  const aspect = vw / vh;
  const wideRoom = aspect >= 1.3;

  const openBook = state.open ? books.find((b) => b.id === state.open) ?? null : null;
  const hoverBook = state.hovered ? books.find((b) => b.id === state.hovered) ?? null : null;

  // Zoom the camera onto the opened book, then reveal the book itself.
  useEffect(() => {
    if (!state.open) return;
    const el = document.querySelector(`[data-book="${state.open}"]`);
    const r = el?.getBoundingClientRect() ?? new DOMRect(vw / 2, vh / 2, 1, vh * 0.62);
    const s = Math.min(4, (vh * 0.62) / r.height);
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let live = true;
    controls.start({ scale: s, x: vw / 2 - s * cx, y: vh / 2 - s * cy, transition: ZOOM }).then(() => live && setViewer(true));
    return () => { live = false; };
  }, [state.open, controls, vw, vh]);

  const onHover = useCallback((id: string | null, rect: DOMRect | null) => {
    dispatch({ type: "hover", id });
    setHoverRect(id ? rect : null);
  }, []);

  // Clicking a book shows its cover first; "Open" on the cover zooms in and opens it.
  const onOpen = useCallback((id: string) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setHoverRect(null);
    setPreview(id);
  }, []);
  const confirmOpen = () => {
    const id = preview;
    setPreview(null);
    if (id) dispatch({ type: "open", id });
  };
  const previewBook = preview ? books.find((b) => b.id === preview) ?? null : null;
  useEffect(() => {
    if (!previewBook) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [previewBook]);

  const openFromNav = (id: string) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    if (state.lamp) return dispatch({ type: "open", id });
    dispatch({ type: "toggleLamp" });
    setTimeout(() => dispatch({ type: "open", id }), 750);
  };

  const close = useCallback(() => {
    setViewer(false);
    controls.start({ scale: 1, x: 0, y: 0, transition: ZOOM }).then(() => {
      dispatch({ type: "close" });
      lastFocus.current?.focus?.();
    });
  }, [controls]);

  const turn = useCallback((dir: 1 | -1) => {
    if (!openBook) return;
    dispatch({ type: "turn", dir, step: vw >= 860 ? 2 : 1, total: openBook.pages.length });
  }, [openBook, vw]);


  return (
    <MotionConfig reducedMotion="user">
      <main className="fixed inset-0 overflow-hidden bg-[#2a2420]">
        <motion.div className="absolute inset-0" style={{ transformOrigin: "0 0" }} animate={controls} aria-hidden={viewer}>
          <Scene
            books={books} lamp={state.lamp} hovered={state.hovered} aspect={aspect}
            onToggleLamp={() => dispatch({ type: "toggleLamp" })} onHover={onHover} onOpen={onOpen}
          />
        </motion.div>

        <header className={`pointer-events-none absolute z-10 ${wideRoom ? "right-[5%] top-[9%] text-right" : "left-0 right-0 top-5 text-center"}`} style={{ opacity: viewer ? 0 : 1, transition: "opacity .4s" }}>
          <h1 className="font-display uppercase leading-[0.95] text-[#f4ecda]" style={{ fontSize: wideRoom ? "clamp(28px, 3.4vw, 54px)" : "30px", textShadow: "0 2px 18px rgba(0,0,0,.6)" }}>
            Preethika<br />Miryala
          </h1>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f0d9a8]/80">Portfolio · 2026</p>
        </header>

        <nav aria-label="Sections" className="absolute left-5 top-4 z-10 flex gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4ecda]/85" style={{ opacity: viewer ? 0 : 1, transition: "opacity .4s", pointerEvents: viewer ? "none" : "auto" }}>
          <button type="button" className="hover:text-[#f0d9a8]" onClick={() => openFromNav("about")}>About</button>
          <button type="button" className="hover:text-[#f0d9a8]" onClick={() => openFromNav("contact")}>Contact</button>
        </nav>
        <div className="absolute right-5 top-4 z-10 flex items-center gap-3" style={{ opacity: viewer ? 0 : 1, transition: "opacity .4s", pointerEvents: viewer ? "none" : "auto" }}>
          <button type="button" className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4ecda]/85 hover:text-[#f0d9a8]" onClick={() => dispatch({ type: "toggleLamp" })} aria-pressed={state.lamp}>
            Light {state.lamp ? "off" : "on"}
          </button>
          <ResumeButton className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4ecda]/85 hover:text-[#f0d9a8] disabled:opacity-40">Resume</ResumeButton>
        </div>
        <p className="pointer-events-none absolute bottom-5 left-5 z-10 font-display text-[15px] uppercase leading-tight text-[#f4ecda]/85" style={{ opacity: viewer ? 0 : 1, transition: "opacity .4s" }}>
          Preethika<br /><span className="font-mono text-[10px] normal-case tracking-normal text-[#f0d9a8]/70">Miryala · Hyderabad</span>
        </p>

        {!state.lamp && (
          <p className="pointer-events-none absolute left-1/2 top-[44%] z-10 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f0d9a8]/80">
            Pull the cord to turn on the light
          </p>
        )}

        {hoverBook && hoverRect && !state.open && !previewBook && <HoverLabel book={hoverBook} />}
        {previewBook && !state.open && <BookPreview book={previewBook} onOpen={confirmOpen} onDismiss={() => setPreview(null)} />}

        <AnimatePresence>
          {openBook && viewer && (
            <BookViewer key={openBook.id} book={openBook} page={state.page} wide={vw >= 860} vw={vw} vh={vh} onTurn={turn} onClose={close} />
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
