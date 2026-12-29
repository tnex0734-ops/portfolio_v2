"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Hand,
  Layers,
  RotateCcw,
  Sparkle,
} from "lucide-react";
import { uxUiProjects, type UxUiProject } from "@/lib/content";
import { cn } from "@/lib/utils";
import {
  EditorialRevealText,
  ScrambleRevealText,
  TypeRevealText,
} from "@/components/MotionText";

interface UxUiIdCardsSectionProps {
  onOpenModal?: (project: UxUiProject) => void;
}

interface ProjectDossierMeta {
  role: string;
  description: string;
  deliverables: string[];
  badgeId: string;
  ctaText: string;
  stamp: string;
}

const PROJECT_DETAILS: Record<string, ProjectDossierMeta> = {
  "01": {
    role: "UX Research & Interactive Prototype",
    description:
      "Comprehensive gaming ecosystem designed from ground zero. Synthesized player personas and user journey maps on Miro, followed by an interactive design system and responsive prototype built in Stitch with Google.",
    deliverables: [
      "Miro Journey Maps",
      "Stitch Prototype",
      "Gaming UI System",
      "Edge-Case Usability",
    ],
    badgeId: "ID-01 // NEXUS-GG",
    ctaText: "Launch Dual Prototype",
    stamp: "MIRO + STITCH",
  },
  "02": {
    role: "Lead UI/UX Redesign",
    description:
      "Complete aesthetic and architectural overhaul eliminating repetitive AI slop. Re-engineered information hierarchy, crafted human-centric typography tokens, and documented transparent design decisions directly in Figma.",
    deliverables: [
      "Figma Master File",
      "Anti-Slop Art Direction",
      "Design Tokens",
      "Responsive Flow",
    ],
    badgeId: "ID-02 // PALMIST-REDESIGN",
    ctaText: "Open Figma Project",
    stamp: "FIGMA SYSTEM",
  },
  "03": {
    role: "Product Design Intern (Production)",
    description:
      "End-to-end fintech interface shipped into live production. Architected transaction monitoring workflows, high-density data tables, and an accessible component library under stringent fintech compliance.",
    deliverables: [
      "Shipped in Production",
      "Transaction Dashboard",
      "Figma Component System",
      "Design Specs",
    ],
    badgeId: "ID-03 // EQUIFIZ-FINTECH",
    ctaText: "Open Production Case",
    stamp: "SHIPPED LIVE",
  },
};

function getProjectDetails(project: UxUiProject, index: number): ProjectDossierMeta {
  return (
    PROJECT_DETAILS[project.number] || {
      role: "Product & UX/UI Designer",
      description: project.subtitle,
      deliverables: ["Figma Design", "Prototype", "Architecture", "Design Tokens"],
      badgeId: `ID-0${index + 1} // CASE-STUDY`,
      ctaText: "View Project",
      stamp: "CASE STUDY",
    }
  );
}

interface PixelTileSpec {
  id: number;
  delay: number;
  color: string;
  driftX: number;
  driftY: number;
}

const PIXEL_PALETTE = [
  "#e52424",
  "#220608",
  "#fff5f5",
  "#e52424",
  "#a4133c",
  "#ffffff",
];

function createPixelGrid(cols: number, rows: number, seed: number): PixelTileSpec[] {
  const total = cols * rows;
  const cells: PixelTileSpec[] = [];
  for (let i = 0; i < total; i += 1) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    // Deterministic hash for staggered diagonal-random scatter
    const hash = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
    const rand = hash - Math.floor(hash);
    const diagonalBias = (r + c) / (cols + rows);
    const delay = (diagonalBias * 0.45 + rand * 0.55) * 0.28;
    const colorIdx = Math.floor(rand * PIXEL_PALETTE.length) % PIXEL_PALETTE.length;
    cells.push({
      id: i,
      delay,
      color: PIXEL_PALETTE[colorIdx],
      driftX: (rand - 0.5) * 12,
      driftY: (diagonalBias - 0.5) * 14,
    });
  }
  return cells;
}

/**
 * Hardware-accelerated square pixel dissolve overlay inside a held card
 * when it vanishes out of the hand toward the foreground spotlight.
 */
function PixelVanishLayer({
  seed,
  reducedMotion,
}: {
  seed: number;
  reducedMotion: boolean;
}) {
  const cells = useMemo(() => createPixelGrid(7, 10, seed), [seed]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-30 pointer-events-none grid grid-cols-7 grid-rows-10 rounded-[14px] overflow-hidden"
    >
      {cells.map((cell) => (
        <motion.span
          key={cell.id}
          initial={{ opacity: 0, scale: 0.7, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.7, 1.06, 0.9, 0.2],
            x: [0, 0, cell.driftX * 0.5, cell.driftX],
            y: [0, 0, cell.driftY * 0.5, cell.driftY],
          }}
          transition={{
            duration: 0.24,
            delay: cell.delay * 0.65,
            times: [0, 0.22, 0.65, 1],
            ease: "easeOut",
          }}
          style={{ backgroundColor: cell.color }}
          className="block w-full h-full"
        />
      ))}
    </div>
  );
}

/**
 * Reverse pixel-curtain materialization: dense square pixels sweep clear in a
 * deterministic scatter pattern to reveal the crisp foreground dossier card.
 */
function PixelMaterializeCurtain({
  seed,
  reducedMotion,
}: {
  seed: number;
  reducedMotion: boolean;
}) {
  const cells = useMemo(() => createPixelGrid(10, 12, seed + 17), [seed]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-40 pointer-events-none grid grid-cols-10 grid-rows-12 rounded-[22px] overflow-hidden"
    >
      {cells.map((cell) => (
        <motion.span
          key={cell.id}
          initial={{ opacity: 1, scale: 1.04 }}
          animate={{
            opacity: [1, 1, 0],
            scale: [1.04, 0.95, 0.25],
          }}
          transition={{
            duration: 0.42,
            delay: cell.delay,
            times: [0, 0.42, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ backgroundColor: cell.color }}
          className="block w-full h-full"
        />
      ))}
    </div>
  );
}

interface FanLayoutSpec {
  baseRotate: number;
  offsetXPercent: number;
  offsetYPercent: number;
  zIndex: number;
}

// Carefully tuned to `hand_palm.png` (677x894) + `hand_thumb_front.png` grip geometry:
// Left wing (01) tucks its lower-right grip pad behind the thumb web;
// Center (02) sits highest above the thumb knuckle with bottom strip held;
// Right wing (03) fans rightward over the 4 upright halftone fingers.
const FAN_POSITIONS: FanLayoutSpec[] = [
  { baseRotate: -22, offsetXPercent: -34, offsetYPercent: -6, zIndex: 1 },
  { baseRotate: -1, offsetXPercent: 3, offsetYPercent: -18, zIndex: 2 },
  { baseRotate: 20, offsetXPercent: 40, offsetYPercent: -3, zIndex: 3 },
];

const SHORT_FAN_TITLES: Record<string, string> = {
  "01": "Nexus GG",
  "02": "Palmist.io",
  "03": "Equifiz",
};

interface HeldFanCardProps {
  project: UxUiProject;
  index: number;
  spec: FanLayoutSpec;
  status: "in-hand" | "vanishing" | "extracted";
  isHovered: boolean;
  reducedMotion: boolean;
  onHoverChange: (index: number | null) => void;
  onSelect: (index: number) => void;
}

function HeldFanCard({
  project,
  index,
  spec,
  status,
  isHovered,
  reducedMotion,
  onHoverChange,
  onSelect,
}: HeldFanCardProps) {
  const details = getProjectDetails(project, index);
  const isExtracted = status === "extracted";
  const isVanishing = status === "vanishing";

  return (
    <div
      style={{
        left: `${50 + spec.offsetXPercent}%`,
        top: `${spec.offsetYPercent}%`,
        zIndex: isHovered && status === "in-hand" ? 15 : spec.zIndex,
      }}
      className="
        absolute -translate-x-1/2 -translate-y-[82%]
        w-[40%] max-w-[154px] aspect-[5/7]
        origin-bottom
      "
    >
      {isExtracted ? (
        /* Empty pixel silhouette left inside the hand once this card has popped upfront */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          style={{ transform: `rotate(${spec.baseRotate}deg)` }}
          className="
            w-full h-full rounded-[14px]
            border-2 border-dashed border-[#e52424]/55
            bg-[#fff5f5]/55 flex flex-col items-center justify-center p-2 text-center
            pointer-events-none select-none
          "
        >
          <span className="w-2.5 h-2.5 bg-[#e52424] mb-1.5" />
          <span className="font-mono text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-[#e52424]">
            {project.number} // UPFRONT
          </span>
          <span className="font-mono text-[7px] text-[#88424a] uppercase mt-0.5">
            In Spotlight
          </span>
        </motion.div>
      ) : (
        <motion.button
          type="button"
          onClick={() => onSelect(index)}
          onMouseEnter={() => onHoverChange(index)}
          onMouseLeave={() => onHoverChange(null)}
          onFocus={() => onHoverChange(index)}
          onBlur={() => onHoverChange(null)}
          aria-label={`Select ${project.title} — vanishes into foreground preview`}
          initial={false}
          animate={{
            rotate: isHovered && !reducedMotion ? spec.baseRotate * 0.55 : spec.baseRotate,
            y: isHovered && !reducedMotion ? -18 : 0,
            scale: isHovered && !reducedMotion ? 1.06 : 1,
            opacity: isVanishing ? (reducedMotion ? 0 : 0.15) : 1,
          }}
          transition={
            reducedMotion
              ? { duration: 0.15 }
              : {
                  rotate: { type: "spring", stiffness: 310, damping: 24, mass: 0.85 },
                  y: { type: "spring", stiffness: 310, damping: 24, mass: 0.85 },
                  scale: { type: "spring", stiffness: 310, damping: 24, mass: 0.85 },
                  opacity: { duration: 0.15, ease: "easeOut" },
                }
          }
          className={cn(
            "group relative w-full h-full rounded-[14px] border-2 border-[#220608] bg-white p-1.5 sm:p-2",
            "flex flex-col justify-between text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e52424]",
            "shadow-[4px_5px_0_#220608] transition-shadow duration-200",
            isHovered && "shadow-[6px_8px_0_#e52424] border-[#e52424]"
          )}
        >
          {/* Title & Number Plate placed cleanly at the TOP above thumb/finger grip zone */}
          <div className="pb-1 border-b border-[#220608]/12">
            <div className="flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1 font-mono text-[8px] sm:text-[9px] font-black text-[#e52424] tracking-wider">
                <span className="w-1.5 h-1.5 bg-[#e52424]" />
                <span>{project.number}</span>
              </span>
              <span className="font-mono text-[7px] sm:text-[8px] font-bold uppercase text-[#88424a] truncate">
                {details.stamp}
              </span>
            </div>
            <h4 className="card-title-font mt-0.5 text-[11px] sm:text-[14px] font-extrabold text-[#220608] leading-tight truncate">
              {SHORT_FAN_TITLES[project.number] || project.title}
            </h4>
            <p className="font-mono text-[6.5px] sm:text-[7.5px] font-bold uppercase text-[#88424a] truncate">
              {project.category}
            </p>
          </div>

          {/* Crisp preview thumbnail */}
          <div className="relative w-full flex-1 my-1 rounded-[8px] bg-[#0a0304] border border-[#220608]/20 overflow-hidden flex items-center justify-center p-1">
            <img
              src={project.coverImage}
              alt={project.title}
              loading="eager"
              className="w-full h-full object-contain pointer-events-none select-none transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Bottom grip bar sits neatly under thumb/knuckles so no title text is ever occluded */}
          <div className="pt-0.5 flex items-center justify-between gap-1 opacity-85">
            <div className="flex items-center gap-0.5">
              <span className="w-3 h-1.5 bg-[#220608]/75 rounded-2xs" />
              <span className="w-1.5 h-1.5 bg-[#e52424]" />
              <span className="w-5 h-1 bg-[#220608]/30 rounded-2xs" />
            </div>
            <ArrowUpRight
              size={11}
              className="shrink-0 text-[#e52424] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>

          {/* Pixel Vanish Burst when clicked */}
          {isVanishing && (
            <PixelVanishLayer seed={index + 1} reducedMotion={reducedMotion} />
          )}
        </motion.button>
      )}
    </div>
  );
}

interface UpfrontSpotlightCardProps {
  project: UxUiProject;
  index: number;
  total: number;
  projects: UxUiProject[];
  reducedMotion: boolean;
  onSelectIndex: (idx: number) => void;
  onBackToHand: () => void;
  onLaunch: (project: UxUiProject) => void;
}

function UpfrontSpotlightCard({
  project,
  index,
  projects,
  reducedMotion,
  onSelectIndex,
  onBackToHand,
  onLaunch,
}: UpfrontSpotlightCardProps) {
  const details = getProjectDetails(project, index);

  return (
    <motion.article
      key={project.number}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
      transition={
        reducedMotion
          ? { duration: 0.16 }
          : { type: "spring", stiffness: 280, damping: 25, mass: 0.9 }
      }
      className="
        relative w-full max-w-[500px] mx-auto
        rounded-[22px] border-2 border-[#220608] bg-white
        shadow-[8px_8px_0_#220608] overflow-hidden
        p-4 sm:p-6 flex flex-col gap-3.5
      "
    >
      {/* Square Pixel Materialization Curtain over incoming card */}
      <PixelMaterializeCurtain seed={index + 3} reducedMotion={reducedMotion} />

      {/* Top Tactical Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#220608]/12">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 bg-[#e52424]" />
          <span className="font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-[#e52424]">
            {details.badgeId}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Quick-switch 01 / 02 / 03 tabs */}
          <div
            role="tablist"
            aria-label="Switch active UI/UX project"
            className="inline-flex items-center bg-[#fff5f5] border border-[#220608]/20 rounded-md p-0.5"
          >
            {projects.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => !active && onSelectIndex(idx)}
                  className={cn(
                    "px-2 py-0.5 font-mono text-[10px] font-black rounded-sm transition-colors cursor-pointer",
                    active
                      ? "bg-[#220608] text-white"
                      : "text-[#220608]/70 hover:text-[#e52424]"
                  )}
                >
                  {item.number}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBackToHand}
            className="
              inline-flex items-center gap-1 px-2.5 py-1 rounded-md
              border border-[#220608]/25 bg-white hover:border-[#e52424] hover:text-[#e52424]
              font-mono text-[10px] font-bold uppercase tracking-wider text-[#220608]
              transition-colors cursor-pointer
            "
            aria-label="Return card to hand"
          >
            <RotateCcw size={11} />
            <span>Return</span>
          </button>
        </div>
      </div>

      {/* Clickable Visual Preview Bezel — clicking preview directly opens the project */}
      <button
        type="button"
        onClick={() => onLaunch(project)}
        className="
          group relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden
          bg-[#0a0304] border-2 border-[#220608]/20 hover:border-[#e52424]
          flex items-center justify-center p-3 transition-colors cursor-pointer
        "
        aria-label={`Open ${project.title}`}
      >
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-contain pointer-events-none select-none transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span
          className="
            absolute bottom-2.5 right-2.5 inline-flex items-center gap-1
            px-2.5 py-1 rounded-md bg-white/95 border border-[#220608]/30
            font-mono text-[9px] font-black uppercase tracking-wider text-[#220608]
            group-hover:bg-[#e52424] group-hover:text-white group-hover:border-[#e52424]
            transition-colors
          "
        >
          <span>Preview &amp; View</span>
          <ArrowUpRight size={11} />
        </span>
      </button>

      {/* Typography Dossier Details */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#e52424] flex items-center gap-1.5">
            <Sparkle size={11} className="fill-[#e52424] text-[#e52424]" />
            <ScrambleRevealText text={project.category} duration={0.4} />
          </span>
          <span className="card-serif-italic text-sm sm:text-base text-[#88424a]">
            {details.role}
          </span>
        </div>

        <h4 className="card-title-font text-2xl sm:text-[28px] font-extrabold text-[#220608] leading-tight">
          {project.title}
        </h4>

        <p className="card-body-font text-xs sm:text-sm text-[#4a1c21] leading-relaxed">
          {details.description}
        </p>
      </div>

      {/* Deliverables Strip */}
      <div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] font-black uppercase tracking-widest text-[#88424a] mb-1.5">
          <Layers size={11} className="text-[#e52424]" />
          <span>Key Artifacts &amp; Deliverables</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {details.deliverables.map((item) => (
            <div
              key={item}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#fff5f5] border border-[#220608]/12 font-mono text-[10px] font-bold text-[#220608]"
            >
              <CheckCircle2 size={11} className="text-[#e52424] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="pt-1 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onLaunch(project)}
          className="
            flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl
            bg-[#e52424] hover:bg-[#c91818] active:translate-y-[1px]
            text-white font-mono text-xs font-black uppercase tracking-wider
            shadow-[4px_4px_0_#220608] transition-all cursor-pointer
          "
        >
          <span>{details.ctaText}</span>
          <ArrowUpRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}

export function UxUiIdCardsSection({ onOpenModal }: UxUiIdCardsSectionProps) {
  const projects = uxUiProjects.slice(0, 3);
  const reducedMotion = Boolean(useReducedMotion());

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [vanishingIndex, setVanishingIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const vanishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (vanishTimerRef.current) {
      clearTimeout(vanishTimerRef.current);
      vanishTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const handleLaunch = useCallback(
    (project: UxUiProject) => {
      if (project.hasModal) {
        onOpenModal?.(project);
      } else if (project.link) {
        window.open(project.link, "_blank", "noopener,noreferrer");
      }
    },
    [onOpenModal]
  );

  const handleSelectCard = useCallback(
    (index: number) => {
      if (vanishingIndex !== null || index === activeIndex) return;
      clearTimer();

      if (reducedMotion) {
        setActiveIndex(index);
        return;
      }

      // Beat 1: Selected card inside the hand vanishes in square pixels (0..220ms)
      setVanishingIndex(index);
      vanishTimerRef.current = setTimeout(() => {
        setVanishingIndex(null);
        // Beat 2: Card disappears from hand slot and pixel-materializes upfront
        setActiveIndex(index);
      }, 220);
    },
    [activeIndex, clearTimer, reducedMotion, vanishingIndex]
  );

  const handleBackToHand = useCallback(() => {
    clearTimer();
    setVanishingIndex(null);
    setActiveIndex(null);
  }, [clearTimer]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleBackToHand();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handleBackToHand]);

  const activeProject = activeIndex !== null ? projects[activeIndex] ?? null : null;

  return (
    <div className="relative w-full rounded-3xl border-2 border-[var(--ink)] bg-[#ffffff] shadow-[8px_8px_0_#220608] overflow-hidden select-none py-6 sm:py-9 px-4 sm:px-8">
      {/* Subtle architectural dot-grid background texture matching portfolio blueprint system */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(34, 6, 8, 0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* ── Section Header ── */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-5 sm:mb-7">
        <h3 className="display-font text-3xl sm:text-5xl md:text-6xl font-black uppercase text-[var(--ink)] tracking-tight leading-[1.05]">
          <TypeRevealText text="UX / UI Projects" speedMs={30} cursor={false} />{" "}
          <motion.span
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="inline-block text-[#e52424] origin-center"
          >
            ✦
          </motion.span>{" "}
          <TypeRevealText text="Built to Ship" delay={0.35} speedMs={30} cursor />
        </h3>

        <EditorialRevealText
          as="p"
          text="Comprehensive user research, interactive component prototypes, production design systems, and Figma files."
          stagger={0.025}
          className="mt-3 text-xs sm:text-sm text-[var(--muted)] font-medium max-w-xl mx-auto"
        />

        {/* Feature Pill Badges */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {[
            "UX Research",
            "Interactive Prototypes",
            "Design Systems",
            "Figma Component Architecture",
            "Production Ready",
          ].map((pill) => (
            <span
              key={pill}
              className="inline-block px-3 py-1 rounded-full bg-white border border-[var(--ink)]/15 text-[10px] sm:text-[11px] font-mono font-bold text-[var(--ink)] shadow-2xs hover:border-[#e52424] hover:text-[#e52424] transition-colors"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      {/* ── Interactive Stage: Halftone Hand + 3 Fanned Cards <-> Upfront Pixel Dossier ── */}
      <div
        className={cn(
          "relative z-10 max-w-5xl mx-auto transition-all",
          activeProject
            ? "grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 min-h-[420px] sm:min-h-[460px]"
            : "flex flex-col items-center justify-end border-b-2 border-[#220608]/15"
        )}
      >
        {/* Left / Center Hand Holding 3 Fanned Cards
            On mobile when upfront card is active, hide the hand cleanly so the foreground dossier fills the viewport;
            On desktop (lg+), keep the hand visible beside it with the empty pixel slot so clicking any remaining card swaps seamlessly. */}
        <motion.div
          layout={!reducedMotion}
          transition={{ type: "spring", stiffness: 250, damping: 28 }}
          className={cn(
            "relative flex flex-col items-center justify-end",
            activeProject
              ? "hidden lg:flex lg:col-span-5 lg:border-b-2 lg:border-[#220608]/15"
              : "w-full"
          )}
        >
          {/* Tactical Deck Telemetry Readout */}
          <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#fff5f5] border border-[#220608]/15 font-mono text-[10px] font-black uppercase tracking-widest text-[#220608]">
            <span className="w-2 h-2 bg-[#e52424]" />
            <span>
              {activeProject
                ? `DECK // 02 HELD · ${activeProject.number} UPFRONT`
                : "DECK // 03 CASE STUDIES IN HAND"}
            </span>
          </div>

          {/* Generous top room (`pt-20 xs:pt-24 sm:pt-28`) so fanned cards sit cleanly above palm grip without clipping, and entire section fits cleanly in 900px viewport */}
          <div
            className={cn(
              "relative pt-20 xs:pt-24 sm:pt-28 pb-0 mx-auto transition-transform duration-300",
              activeProject
                ? "w-[240px] sm:w-[275px]"
                : "w-[225px] xs:w-[248px] sm:w-[295px] md:w-[310px]"
            )}
          >
            {/* Hand Coordinate Box matching `hand_palm.png` exact aspect ratio (677 / 894) */}
            <div className="relative w-full aspect-[677/894]">
              {/* Layer 1: Halftone Hand Back / Open Palm & Fingers */}
              <img
                src="/assets/uxui/hand_palm.png"
                alt="Illustrated ink and red halftone hand holding 3 UI/UX project cards"
                loading="eager"
                className="absolute inset-0 z-10 w-full h-full object-contain pointer-events-none select-none"
              />

              {/* Layer 2: 3 Interactive Fanned Cards Seated Inside Palm Grip (between palm/fingers and front thumb) */}
              <div
                className="
                  absolute left-[43%] top-[33%] w-full h-0 z-20
                  -translate-x-1/2
                "
              >
                {projects.map((project, idx) => {
                  const status: "in-hand" | "vanishing" | "extracted" =
                    vanishingIndex === idx
                      ? "vanishing"
                      : activeIndex === idx
                        ? "extracted"
                        : "in-hand";

                  return (
                    <HeldFanCard
                      key={project.number}
                      project={project}
                      index={idx}
                      spec={FAN_POSITIONS[idx]}
                      status={status}
                      isHovered={hoveredIndex === idx}
                      reducedMotion={reducedMotion}
                      onHoverChange={setHoveredIndex}
                      onSelect={handleSelectCard}
                    />
                  );
                })}
              </div>

              {/* Layer 3: Foreground Thumb Pressing Front Lower Grip Corner */}
              <img
                src="/assets/uxui/hand_thumb_front.png"
                alt=""
                aria-hidden="true"
                loading="eager"
                className="absolute inset-0 z-30 w-full h-full object-contain pointer-events-none select-none"
              />
            </div>
          </div>
        </motion.div>

        {/* Upfront Pixel-Materialized Case Study Dossier */}
        <AnimatePresence mode="wait">
          {activeProject && activeIndex !== null && (
            <div className="lg:col-span-7 w-full flex items-center justify-center relative z-40">
              <UpfrontSpotlightCard
                key={activeProject.number}
                project={activeProject}
                index={activeIndex}
                total={projects.length}
                projects={projects}
                reducedMotion={reducedMotion}
                onSelectIndex={handleSelectCard}
                onBackToHand={handleBackToHand}
                onLaunch={handleLaunch}
              />
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Bottom Interactive Instruction Cue ── */}
      <div className="relative z-10 mt-5 sm:mt-6 text-center flex flex-col items-center gap-1.5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fcf8f8] border border-neutral-300 text-neutral-600 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
          <Hand size={12} className="text-[#e52424] shrink-0" />
          {activeProject ? (
            <>
              <span className="hidden lg:inline">
                Click another card in hand to swap · Click Preview or Launch to view project
              </span>
              <span className="lg:hidden">
                Use 01 / 02 / 03 above to switch · Tap Return for hand
              </span>
            </>
          ) : (
            <span>
              Click any card in hand to bring it upfront · View case studies &amp; prototypes
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
