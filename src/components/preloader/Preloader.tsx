"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const LETTERS = [
  {
    char: "T",
    src: "/assets/preloader/letters/letter_t.png",
    noteTop: "const t = 'taushik';",
    noteBottom: "",
  },
  {
    char: "A",
    src: "/assets/preloader/letters/letter_a.png",
    noteTop: "npm run dev",
    noteBottom: "",
  },
  {
    char: "U",
    src: "/assets/preloader/letters/letter_u.png",
    noteTop: "useEffect(() => {",
    noteBottom: '<div className="portfolio">',
  },
  {
    char: "S",
    src: "/assets/preloader/letters/letter_s.png",
    noteTop: "while (s)",
    noteBottom: "border-dashed",
  },
  {
    char: "H",
    src: "/assets/preloader/letters/letter_h.png",
    noteTop: "<h3>",
    noteBottom: "",
  },
  {
    char: "I",
    src: "/assets/preloader/letters/letter_i.png",
    noteTop: "2B_drafting",
    noteBottom: "",
  },
  {
    char: "K",
    src: "/assets/preloader/letters/letter_k.png",
    noteTop: "frame: 100%",
    noteBottom: "FRAME EXPANSION",
  },
] as const;

const PRELOAD_FX = [
  "/assets/preloader/fx/dot_grid.svg",
  "/assets/preloader/fx/reticle_corner.svg",
  "/assets/preloader/fx/code_x_design_note.svg",
  "/assets/preloader/fx/cursor_pointer.svg",
  "/assets/preloader/fx/expand_arrow.svg",
] as const;

export interface PreloaderProps {
  onComplete?: () => void;
  oncePerSession?: boolean;
}

export function Preloader({
  onComplete,
  oncePerSession = false,
}: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);
  const [assetsReady, setAssetsReady] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [expanding, setExpanding] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const handoffFiredRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const fireHandoffOnce = useCallback(() => {
    if (handoffFiredRef.current) return;
    handoffFiredRef.current = true;
    onCompleteRef.current?.();
  }, []);

  // Optional skip via ?skipPreloader=true or once-per-session flag (?replay=1 forces replay)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("skipPreloader") === "true") {
      setIsVisible(false);
      fireHandoffOnce();
      return;
    }

    if (!oncePerSession) return;
    if (params.get("replay") === "1") return;
    if (sessionStorage.getItem("taushik_preloader_seen") === "1") {
      setIsVisible(false);
      fireHandoffOnce();
    }
  }, [oncePerSession, fireHandoffOnce]);

  // Lock both html/body overflow and Lenis smooth scroll while active; restore immediately on exit
  useEffect(() => {
    if (!isVisible) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const getLenis = () =>
      (
        window as unknown as {
          __lenis?: { stop?: () => void; start?: () => void };
        }
      ).__lenis;

    const applyLock = () => {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      getLenis()?.stop?.();
    };
    applyLock();
    const rafId = window.requestAnimationFrame(applyLock);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow =
        prevBodyOverflow === "hidden" ? "" : prevBodyOverflow;
      getLenis()?.start?.();
    };
  }, [isVisible]);

  // Preload all 7 transparent letter PNGs, 5 blueprint SVGs, and fonts before Cycle 1
  useEffect(() => {
    if (!isVisible) return;
    let cancelled = false;

    const loadImg = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const safetyTimeout = new Promise<void>((resolve) =>
      setTimeout(resolve, 2500)
    );

    const preloadAll = Promise.all([
      ...LETTERS.map((l) => loadImg(l.src)),
      ...PRELOAD_FX.map((src) => loadImg(src)),
      typeof document !== "undefined" && document.fonts
        ? document.fonts.ready
        : Promise.resolve(),
    ]);

    Promise.race([preloadAll, safetyTimeout]).then(() => {
      if (!cancelled) setAssetsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [isVisible]);

  // 7-Cycle Left-to-Right Frame Reveal -> Step 7/7 K_REVEAL -> EXPAND_FRAME
  useEffect(() => {
    if (!assetsReady || !isVisible) return;

    if (revealedCount < LETTERS.length) {
      const cycleDelay = prefersReducedMotion ? 140 : 275;
      const timer = setTimeout(
        () => {
          setRevealedCount((prev) => prev + 1);
        },
        revealedCount === 0 ? 150 : cycleDelay
      );
      return () => clearTimeout(timer);
    }

    // All 7 letters revealed -> hold briefly (~450ms) showing [STEP 7/7: K_REVEAL -> EXPAND_FRAME]
    const expandTimer = setTimeout(
      () => {
        setExpanding(true);
        fireHandoffOnce();
      },
      prefersReducedMotion ? 180 : 450
    );

    const exitTimer = setTimeout(
      () => {
        if (oncePerSession && typeof window !== "undefined") {
          sessionStorage.setItem("taushik_preloader_seen", "1");
        }
        setIsVisible(false);
      },
      prefersReducedMotion ? 360 : 880
    );

    return () => {
      clearTimeout(expandTimer);
      clearTimeout(exitTimer);
    };
  }, [
    assetsReady,
    isVisible,
    revealedCount,
    prefersReducedMotion,
    oncePerSession,
    fireHandoffOnce,
  ]);

  const activeIndex = Math.max(0, revealedCount - 1);
  const allRevealed = revealedCount === LETTERS.length;
  const progressPercent = Math.round((revealedCount / LETTERS.length) * 100);
  const totalBlocks = 14;
  const filledBlocks = Math.round((progressPercent / 100) * totalBlocks);

  return (
    <AnimatePresence onExitComplete={fireHandoffOnce}>
      {isVisible && (
        <motion.div
          key="taushik-design-engineer-preloader"
          role="status"
          aria-live="polite"
          aria-label={`Loading Taushik portfolio, ${progressPercent} percent`}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.3 : 0.45,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between overflow-hidden bg-[#FAF8F5] text-[#141414] select-none"
          style={{
            backgroundImage: "url('/assets/preloader/fx/dot_grid.svg')",
            backgroundRepeat: "repeat",
          }}
        >
          {/* Faint Center Drafting Crosshairs */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#141414]/10" />
            <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#141414]/10" />
          </div>

          {/* 4 Corner Crimson Drafting Reticles */}
          <img
            src="/assets/preloader/fx/reticle_corner.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-16 h-6 w-6 opacity-70 sm:left-6 sm:top-20"
          />
          <img
            src="/assets/preloader/fx/reticle_corner.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-16 h-6 w-6 opacity-70 sm:right-6 sm:top-20"
          />
          <img
            src="/assets/preloader/fx/reticle_corner.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 opacity-75 sm:bottom-6 sm:left-6"
          />
          <img
            src="/assets/preloader/fx/reticle_corner.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 opacity-75 sm:bottom-6 sm:right-6"
          />

          {/* Top Drafting HUD Bar */}
          <header className="relative z-10 flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-8 sm:py-5">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#141414] bg-[#DC2626] text-[10px] font-bold text-[#FAF8F5]">
                T
              </span>
              <span className="text-sm font-bold tracking-tight sm:text-base">
                Taushik.
              </span>
              <span className="h-4 w-px bg-[#141414]/25" />
              <span className="rounded-full border border-[#141414] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase sm:text-xs">
                DESIGN ENGINEER
              </span>
            </div>

            <div className="font-mono text-[10px] font-medium tracking-wider tabular-nums text-[#141414]/80 sm:text-xs">
              [PRELOADER_ACTIVE // STATUS: {progressPercent}%_READY]
            </div>
          </header>

          {/* Center TAUSHIK Drafting Stage */}
          <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-3 sm:px-6">
            {/* Step 7/7 Expand Prompt */}
            <div className="mb-8 flex h-6 items-center justify-center sm:mb-14">
              {allRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border border-[#DC2626] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#DC2626] uppercase sm:text-xs"
                >
                  [STEP 7/7: K_REVEAL -&gt; EXPAND_FRAME]
                </motion.div>
              )}
            </div>

            {/* Reserved 7-Slot Row (Zero Layout Shift on Reveal) */}
            <div className="relative flex max-w-full items-center justify-center gap-1 sm:gap-2 md:gap-3">
              {LETTERS.map((letter, idx) => {
                const isRevealed = idx < revealedCount;
                const isActive = revealedCount > 0 && idx === activeIndex;

                return (
                  <div
                    key={letter.char}
                    className="relative flex h-24 w-[42px] shrink-0 items-center justify-center sm:h-36 sm:w-20 md:h-44 md:w-24 lg:h-52 lg:w-28"
                  >
                    {/* Top Code Micro-Annotation */}
                    {isRevealed && letter.noteTop && (
                      <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-[#6B6863] sm:-top-9 md:block"
                      >
                        {letter.noteTop}
                      </motion.span>
                    )}

                    {/* Bottom Code Micro-Annotation */}
                    {isRevealed && letter.noteBottom && (
                      <motion.span
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="pointer-events-none absolute -bottom-11 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-[#6B6863] sm:-bottom-12 lg:block"
                      >
                        {letter.noteBottom}
                      </motion.span>
                    )}

                    {/* Traveling Red Dashed Bounding Frame */}
                    {isActive && (
                      <motion.div
                        layoutId="active-letter-frame"
                        layout
                        animate={
                          expanding && !prefersReducedMotion
                            ? { scale: 18, opacity: 0 }
                            : { scale: 1, opacity: 1 }
                        }
                        transition={
                          expanding
                            ? {
                                duration: prefersReducedMotion ? 0.3 : 0.65,
                                ease: [0.76, 0, 0.24, 1],
                              }
                            : {
                                layout: prefersReducedMotion
                                  ? { duration: 0.08 }
                                  : {
                                      type: "spring",
                                      stiffness: 380,
                                      damping: 30,
                                      mass: 0.8,
                                    },
                              }
                        }
                        className="pointer-events-none absolute -inset-1.5 z-20 border-2 border-dashed border-[#DC2626] sm:-inset-3"
                      >
                        {/* 4 Corner CAD Anchor Handles */}
                        <span className="absolute -left-1.5 -top-1.5 h-2.5 w-2.5 border border-[#DC2626] bg-[#FAF8F5]" />
                        <span className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 border border-[#DC2626] bg-[#FAF8F5]" />
                        <span className="absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border border-[#DC2626] bg-[#FAF8F5]" />
                        <span className="absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 border border-[#DC2626] bg-[#FAF8F5]" />

                        {/* Pointer Cursor Tracking Active Selection Frame */}
                        {!allRevealed && (
                          <img
                            src="/assets/preloader/fx/cursor_pointer.svg"
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-5 -right-5 h-5 w-5"
                          />
                        )}

                        {/* Step 7/7: 4 Diagonal Crimson Expansion Arrows around K Frame */}
                        {allRevealed && (
                          <>
                            <img
                              src="/assets/preloader/fx/expand_arrow.svg"
                              alt=""
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-5 -top-5 h-4 w-4 sm:-right-6 sm:-top-6 sm:h-5 sm:w-5"
                            />
                            <img
                              src="/assets/preloader/fx/expand_arrow.svg"
                              alt=""
                              aria-hidden="true"
                              className="pointer-events-none absolute -left-5 -top-5 h-4 w-4 -rotate-90 sm:-left-6 sm:-top-6 sm:h-5 sm:w-5"
                            />
                            <img
                              src="/assets/preloader/fx/expand_arrow.svg"
                              alt=""
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-5 -right-5 h-4 w-4 rotate-90 sm:-bottom-6 sm:-right-6 sm:h-5 sm:w-5"
                            />
                            <img
                              src="/assets/preloader/fx/expand_arrow.svg"
                              alt=""
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-5 -left-5 h-4 w-4 rotate-180 sm:-bottom-6 sm:-left-6 sm:h-5 sm:w-5"
                            />
                          </>
                        )}
                      </motion.div>
                    )}

                    {/* Transparent Letter PNG Asset */}
                    {isRevealed && (
                      <motion.img
                        data-preloader-letter={letter.char}
                        src={letter.src}
                        alt={letter.char}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.9, y: 10 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.14 }
                            : { type: "spring", stiffness: 420, damping: 26 }
                        }
                        className="pointer-events-none relative z-10 h-full w-full object-contain"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Decorative CODE x DESIGN Sticky Note */}
            <img
              src="/assets/preloader/fx/code_x_design_note.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none mt-8 h-14 w-auto opacity-90 sm:mt-10 sm:h-16"
            />
          </main>

          {/* Bottom Progress Pill & Completion Spec */}
          <footer className="relative z-10 flex flex-col items-center gap-1.5 px-4 pb-5 text-center sm:px-6 sm:pb-6">
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-md border border-[#141414] bg-[#FAF8F5] px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider sm:gap-2 sm:px-3.5 sm:text-xs">
              <span>LOADING SEQUENCE</span>
              <span className="text-[#DC2626]">•</span>
              <span className="tracking-tighter">
                [{"█".repeat(filledBlocks)}
                {"░".repeat(totalBlocks - filledBlocks)}]
              </span>
              <span className="font-bold tabular-nums">{progressPercent}%</span>
              <span className="text-[#DC2626]">•</span>
              <span>FRAME TRAVELING LEFT → RIGHT</span>
            </div>
            <p className="max-w-[270px] px-2 font-mono text-[9px] leading-relaxed tracking-widest text-[#141414]/65 uppercase sm:max-w-none sm:px-0 sm:text-[10px]">
              ON COMPLETION: FRAME ENLARGES INTO FULL SCREEN HERO SECTION
            </p>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
