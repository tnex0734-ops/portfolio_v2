"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  Mail,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Deterministic square pixel dither pattern matching the crimson pixel transition frame
const PIXEL_DITHER_ROW_TOP = [
  1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0,
  1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0,
];
const PIXEL_DITHER_ROW_MID = [
  1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1,
  0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0,
];

interface StickerPeelCornerProps {
  cornerColor?: string;
}

function StickerPeelCorner({ cornerColor = "#f0d4d4" }: StickerPeelCornerProps) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 overflow-hidden"
    >
      <span
        style={{ backgroundColor: cornerColor }}
        className="block w-full h-full border-t border-l border-[#141414]/40 origin-bottom-right"
      />
    </span>
  );
}

/**
 * Swiss bracket reticle framing the notched nameplate (referencing the Skale
 * white cutout notch straddling the paper-to-crimson boundary).
 */
function ReticleCornerBrackets() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#e52424]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2.5 w-3 h-3 border-t-2 border-r-2 border-[#e52424]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-2.5 w-3 h-3 border-b-2 border-l-2 border-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -right-2.5 w-3 h-3 border-b-2 border-r-2 border-white"
      />
    </>
  );
}

export function StickerFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const isFooterVisible = useInView(footerRef, { once: true, amount: 0.05 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (e: React.MouseEvent, value: string, key: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        // Fallback blocked cleanly
      }
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative w-full overflow-hidden select-none bg-[#fff5f5] pt-10 sm:pt-14 scroll-mt-16"
    >
      {/* ── 1. Top Paper Eyebrow above the Cutout Notch ── */}
      <div className="relative z-20 flex flex-col items-center px-4 text-center">
        <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#b41818] mb-3 sm:mb-4">
          AI-Native Product Builder &middot; Design Engineer
        </p>

        {/* ── 2. Bracketed White Cutout Nameplate Straddling the White / Crimson Boundary ── */}
        <div className="relative inline-block -mb-5 sm:-mb-7 z-30">
          <ReticleCornerBrackets />
          <div className="bg-white border-2 border-[#141414] shadow-[6px_6px_0_#141414] px-5 sm:px-10 py-2 sm:py-3 overflow-hidden">
            <motion.h2
              initial={prefersReducedMotion ? { opacity: 1 } : { y: 20, opacity: 0 }}
              animate={
                prefersReducedMotion || isFooterVisible
                  ? { y: 0, opacity: 1 }
                  : { y: 20, opacity: 0 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
              className="card-title-font text-[3.1rem] xs:text-[3.9rem] sm:text-[6rem] md:text-[7.2rem] font-black uppercase tracking-[-0.045em] leading-[0.86] text-[#e52424]"
            >
              TAUSHIK
            </motion.h2>
          </div>
        </div>
      </div>

      {/* ── 3. Red Square Pixel Dither Transition Seam (White Paper -> Full Crimson Canvas) ── */}
      <div aria-hidden="true" className="relative z-10 w-full">
        <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] sm:grid-cols-[repeat(48,minmax(0,1fr))] w-full">
          {PIXEL_DITHER_ROW_TOP.map((filled, idx) => (
            <span
              key={`top-${idx}`}
              className={cn(
                "block aspect-square w-full",
                idx >= 24 && "hidden sm:block",
                filled === 1 ? "bg-[#e52424]" : "bg-[#fff5f5]"
              )}
            />
          ))}
        </div>
        <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] sm:grid-cols-[repeat(48,minmax(0,1fr))] w-full">
          {PIXEL_DITHER_ROW_MID.map((filled, idx) => (
            <span
              key={`mid-${idx}`}
              className={cn(
                "block aspect-square w-full",
                idx >= 24 && "hidden sm:block",
                filled === 1 ? "bg-[#e52424]" : "bg-[#fff5f5]"
              )}
            />
          ))}
        </div>
      </div>

      {/* ── 4. Full-Bleed Crimson Swiss Architectural Bay & Die-Cut Contact Stickers ── */}
      <div className="relative bg-[#e52424] text-white pt-10 sm:pt-14 pb-8 sm:pb-12 px-4 sm:px-6 overflow-hidden">
        {/* Crisp White Halftone Matrix Accent Mound Rising From Bottom */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[210px] sm:h-[260px] opacity-[0.14]"
          preserveAspectRatio="xMidYMax slice"
          viewBox="0 0 1200 280"
        >
          <defs>
            <pattern
              id="footerHalftoneDots"
              x="0"
              y="0"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="7" cy="7" r="4" fill="#ffffff" />
            </pattern>
            <clipPath id="halftoneWaveClip">
              <path d="M 180,280 Q 380,150 560,115 Q 720,85 880,165 Q 980,220 1060,280 Z" />
            </clipPath>
          </defs>
          <rect
            x="0"
            y="0"
            width="1200"
            height="280"
            fill="url(#footerHalftoneDots)"
            clipPath="url(#halftoneWaveClip)"
          />
        </svg>

        {/* Inner Blueprint Container Rails matching Swiss ruler diagram aesthetics */}
        <div className="relative z-10 max-w-6xl mx-auto border-x border-white/25 px-3 sm:px-8 pt-4 pb-6">
          {/* Top Architectural Index Row + Bracketed Status Flag (Video Reference Layout) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start pb-8 border-b border-dashed border-white/30">
            {/* Left Capabilities / Craft Index */}
            <div className="md:col-span-5 font-mono text-[11px] sm:text-xs leading-relaxed text-white/95">
              <div className="text-white/70 mb-1.5 font-bold">// PRACTICE INDEX</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 max-w-xs">
                <span>01 &nbsp;UX Research</span>
                <span>02 &nbsp;Design Systems</span>
                <span>03 &nbsp;AI Products</span>
                <span>04 &nbsp;Frontend Dev</span>
              </div>
            </div>

            {/* Center Horizontal Millimeter Tick Rule */}
            <div className="hidden md:flex md:col-span-3 flex-col items-center justify-center pt-3">
              <div className="w-full h-px bg-white/50 relative flex justify-between px-1">
                {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
                  <span
                    key={tick}
                    className={cn(
                      "block w-px bg-white/70 -mt-1.5",
                      tick % 3 === 0 ? "h-3" : "h-1.5"
                    )}
                  />
                ))}
              </div>
              <span className="mt-2 font-mono text-[9px] uppercase tracking-widest text-white/80">
                17.3850° N · 78.4867° E
              </span>
            </div>

            {/* Right Framed White Callout Box with Pointer Stem */}
            <div className="md:col-span-4 flex md:justify-end">
              <div className="relative inline-flex flex-col items-end">
                <div className="relative bg-white text-[#e52424] px-3.5 py-2 border-2 border-[#141414] shadow-[4px_4px_0_#141414]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1.5 -left-1.5 w-2.5 h-2.5 border-t-2 border-l-2 border-white"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 border-b-2 border-r-2 border-white"
                  />
                  <p className="card-title-font text-xs sm:text-sm font-black leading-tight text-[#141414]">
                    Design for humans,
                  </p>
                  <p className="card-title-font text-xs sm:text-sm font-black leading-tight text-[#e52424]">
                    Built in code.
                  </p>
                </div>
                <span className="hidden sm:block w-px h-6 bg-white/75 mr-6" />
              </div>
            </div>
          </div>

          {/* ── 5. Die-Cut Vinyl Sticker Pack: Nameplate Below -> Interactive Social & Contact Stickers ── */}
          <div className="pt-8 sm:pt-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141414] text-white font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_rgba(255,255,255,0.35)]">
                <span className="w-2 h-2 bg-[#e52424]" />
                <span>TAUSHIK CHANDANA · CONTACT STICKER PACK</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/85">
                CLICK ANY STICKER TO CONNECT OR COPY
              </span>
            </div>

            {/* Sticker Collection Flex Stage */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-2">
              {/* Sticker 1: Email Direct (White/Cream Die-Cut Label + One-Click Copy, non-nested interactive controls) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2.5 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -8, rotate: 0, scale: 1.05 }
                }
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                className="
                  group relative inline-flex items-center gap-3 px-4 py-3 rounded-xl
                  bg-[#FAF8F5] text-[#141414] border-2 border-[#141414]
                  ring-4 ring-white shadow-[5px_7px_0_#141414]
                "
              >
                <a
                  href="mailto:taushikok@gmail.com"
                  className="inline-flex items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e52424] text-white border border-[#141414]">
                    <Mail size={17} />
                  </span>
                  <div className="text-left">
                    <div className="font-mono text-[9px] font-black uppercase tracking-widest text-[#e52424]">
                      DIRECT MAIL
                    </div>
                    <div className="card-title-font text-sm sm:text-base font-extrabold leading-tight">
                      taushikok@gmail.com
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, "taushikok@gmail.com", "email")}
                  aria-label="Copy email address"
                  className="ml-1 px-2 py-1 rounded-md bg-white border border-[#141414]/25 hover:border-[#e52424] text-[10px] font-mono font-bold text-[#141414] flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e52424]"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check size={11} className="text-[#e52424]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      <span>COPY</span>
                    </>
                  )}
                </button>
                <StickerPeelCorner />
              </motion.div>

              {/* Sticker 2: LinkedIn Pill Badge (Dark Carbon Ink Sticker) */}
              <motion.a
                href="https://www.linkedin.com/in/taushik-chandana-16ba14378"
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18, rotate: 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -8, rotate: 0, scale: 1.05 }
                }
                whileTap={{ scale: 0.98 }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 20,
                  delay: 0.04,
                }}
                className="
                  group relative inline-flex items-center gap-3 px-4 py-3 rounded-full
                  bg-[#141414] text-white border-2 border-[#141414]
                  ring-4 ring-white shadow-[5px_7px_0_rgba(20,20,20,0.9)]
                  cursor-pointer focus-visible:outline-none focus-visible:ring-white
                "
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[#141414] font-mono text-xs font-black">
                  in
                </span>
                <div className="text-left pr-1">
                  <div className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#fca5a5]">
                    LINKEDIN
                  </div>
                  <div className="card-title-font text-sm sm:text-base font-extrabold leading-tight flex items-center gap-1">
                    <span>taushik-chandana</span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#e52424] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </motion.a>

              {/* Sticker 3: GitHub Engineering Spec Sticker */}
              <motion.a
                href="https://github.com/tnex0734-ops"
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -8, rotate: 0, scale: 1.05 }
                }
                whileTap={{ scale: 0.98 }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 20,
                  delay: 0.08,
                }}
                className="
                  group relative inline-flex items-center gap-3 px-4 py-3 rounded-lg
                  bg-white text-[#141414] border-2 border-[#141414]
                  ring-4 ring-white shadow-[5px_7px_0_#141414]
                  cursor-pointer focus-visible:outline-none focus-visible:ring-white
                "
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-[#fff5f5] border border-[#141414]/25 text-[#e52424]">
                  <Code2 size={17} />
                </span>
                <div className="text-left">
                  <div className="font-mono text-[9px] font-black uppercase tracking-widest text-[#88424a]">
                    GITHUB // CODE
                  </div>
                  <div className="card-title-font text-sm sm:text-base font-extrabold leading-tight flex items-center gap-1">
                    <span>@tnex0734-ops</span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#e52424] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
                <StickerPeelCorner cornerColor="#e52424" />
              </motion.a>

              {/* Sticker 4: Phone & WhatsApp Vintage Kraft Sticker */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18, rotate: 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: 2.5 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -8, rotate: 0, scale: 1.05 }
                }
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 20,
                  delay: 0.12,
                }}
                className="
                  group relative inline-flex items-center gap-3 px-4 py-3 rounded-xl
                  bg-[#FDF2D6] text-[#141414] border-2 border-[#141414]
                  ring-4 ring-white shadow-[5px_7px_0_#141414]
                "
              >
                <a
                  href="https://wa.me/918919237170"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#141414] text-white">
                    <MessageCircle size={17} />
                  </span>
                  <div className="text-left">
                    <div className="font-mono text-[9px] font-black uppercase tracking-widest text-[#b41818]">
                      WHATSAPP / PHONE
                    </div>
                    <div className="card-title-font text-sm sm:text-base font-extrabold leading-tight">
                      +91 8919237170
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, "+918919237170", "phone")}
                  aria-label="Copy phone number"
                  className="ml-1 px-2 py-1 rounded-md bg-white border border-[#141414]/25 hover:border-[#e52424] text-[10px] font-mono font-bold text-[#141414] flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e52424]"
                >
                  {copiedKey === "phone" ? (
                    <>
                      <Check size={11} className="text-[#e52424]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </motion.div>

              {/* Sticker 5: Resume Studio Pass Perforated Sticker */}
              <motion.a
                href="/Taushik_ux_resume.pdf"
                download="Taushik_ux_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -8, rotate: 0, scale: 1.05 }
                }
                whileTap={{ scale: 0.98 }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 20,
                  delay: 0.16,
                }}
                className="
                  group relative inline-flex items-center gap-3 px-4 py-3 rounded-xl
                  bg-white text-[#141414] border-2 border-dashed border-[#e52424]
                  ring-4 ring-white shadow-[5px_7px_0_#141414]
                  cursor-pointer focus-visible:outline-none focus-visible:ring-white
                "
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#e52424] text-white">
                  <Download size={17} />
                </span>
                <div className="text-left">
                  <div className="font-mono text-[9px] font-black uppercase tracking-widest text-[#e52424]">
                    CV / 2026 PDF
                  </div>
                  <div className="card-title-font text-sm sm:text-base font-extrabold leading-tight flex items-center gap-1">
                    <span>Download Resume</span>
                    <ArrowUpRight size={14} className="text-[#e52424]" />
                  </div>
                </div>
              </motion.a>

              {/* Sticker 6: Circular Die-Cut Return-to-Top Stamp Seal */}
              <motion.a
                href="#hero"
                aria-label="Scroll back to top hero"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85, rotate: -12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -8, rotate: 6, scale: 1.08 }
                }
                whileTap={{ scale: 0.95 }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 18,
                  delay: 0.2,
                }}
                className="
                  relative grid h-20 w-20 shrink-0 place-items-center rounded-full
                  bg-[#141414] text-white border-2 border-dashed border-white/80
                  ring-4 ring-white shadow-[4px_6px_0_#141414]
                  text-center cursor-pointer focus-visible:outline-none focus-visible:ring-white
                "
              >
                <div className="flex flex-col items-center justify-center leading-none">
                  <ArrowUp size={15} className="text-[#e52424] mb-1" />
                  <span className="font-mono text-[8px] font-black uppercase tracking-widest">
                    TOP
                  </span>
                  <span className="font-mono text-[7px] text-white/75 mt-0.5">
                    &apos;26
                  </span>
                </div>
              </motion.a>
            </div>
          </div>

          {/* ── 6. Bottom Colophon Sign-Off ── */}
          <div className="mt-8 pt-4 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left font-mono text-[10px] uppercase tracking-widest text-white/85">
            <span>
              {`© ${new Date().getFullYear()} · TAUSHIK CHANDANA · LESS CHAOS. MORE DESIGN.`}
            </span>
            <span>BUILT WITH NEXT.JS &amp; FRAMER MOTION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
