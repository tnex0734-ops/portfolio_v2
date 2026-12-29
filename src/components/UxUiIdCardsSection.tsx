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
import CardHandShowcase, {
  type ShowcaseCardItem,
} from "@/components/CardHandShowcase";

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

const SHORT_FAN_TITLES: Record<string, string> = {
  "01": "Nexus GG",
  "02": "Palmist.io",
  "03": "Equifiz",
};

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
  "#141414",
  "#fff5f5",
  "#DC2626",
  "#a4133c",
  "#ffffff",
];

function createPixelGrid(cols: number, rows: number, seed: number): PixelTileSpec[] {
  const total = cols * rows;
  const cells: PixelTileSpec[] = [];
  for (let i = 0; i < total; i += 1) {
    const r = Math.floor(i / cols);
    const c = i % cols;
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
      className="absolute inset-0 z-30 pointer-events-none grid grid-cols-7 grid-rows-10 rounded-[inherit] overflow-hidden"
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

interface UpfrontSpotlightCardProps {
  project: UxUiProject;
  index: number;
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
        rounded-[22px] border-2 border-[#141414] bg-white
        shadow-[8px_8px_0_#141414] overflow-hidden
        p-4 sm:p-6 flex flex-col gap-3.5
      "
    >
      <PixelMaterializeCurtain seed={index + 3} reducedMotion={reducedMotion} />

      {/* Top Tactical Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#141414]/15">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 bg-[#e52424]" />
          <span className="font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-[#e52424]">
            {details.badgeId}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            role="tablist"
            aria-label="Switch active UI/UX project"
            className="inline-flex items-center bg-[#fff5f5] border border-[#141414]/20 rounded-md p-0.5"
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
                      ? "bg-[#141414] text-white"
                      : "text-[#141414]/75 hover:text-[#e52424]"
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
              border border-[#141414]/30 bg-white hover:border-[#e52424] hover:text-[#e52424]
              font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414]
              transition-colors cursor-pointer
            "
            aria-label="Return card to hand"
          >
            <RotateCcw size={11} />
            <span>Return</span>
          </button>
        </div>
      </div>

      {/* Clickable Visual Preview Bezel */}
      <button
        type="button"
        onClick={() => onLaunch(project)}
        className="
          group relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden
          bg-[#0a0304] border-2 border-[#141414]/25 hover:border-[#e52424]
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
            px-2.5 py-1 rounded-md bg-white border border-[#141414]
            font-mono text-[9px] font-black uppercase tracking-wider text-[#141414]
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

        <h4 className="card-title-font text-2xl sm:text-[28px] font-extrabold text-[#141414] leading-tight">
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
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#fff5f5] border border-[#141414]/15 font-mono text-[10px] font-bold text-[#141414]"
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
            shadow-[4px_4px_0_#141414] border-2 border-[#141414] transition-all cursor-pointer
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

      setVanishingIndex(index);
      vanishTimerRef.current = setTimeout(() => {
        setVanishingIndex(null);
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

  const showcaseCards: [ShowcaseCardItem, ShowcaseCardItem, ShowcaseCardItem] = [0, 1, 2].map(
    (idx) => {
      const project = projects[idx];
      const details = getProjectDetails(project, idx);
      const isVanishing = vanishingIndex === idx;
      const isExtracted = activeIndex === idx;

      return {
        id: project.number,
        ariaLabel: `${project.title} — ${project.category}. Press Enter or click to inspect upfront.`,
        onClick: () => handleSelectCard(idx),
        isExtracted,
        extractedSlot: (
          <div className="w-full h-full rounded-xl sm:rounded-2xl border-2 border-dashed border-[#e52424]/70 bg-[#fff5f5]/80 flex flex-col items-center justify-center p-2 text-center shadow-[3px_4px_0_rgba(20,20,20,0.2)]">
            <span className="w-2.5 h-2.5 bg-[#e52424] mb-1" />
            <span className="font-mono text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-[#e52424]">
              {project.number} // DRAWN
            </span>
            <span className="font-mono text-[7px] text-[#88424a] uppercase mt-0.5">
              In Spotlight
            </span>
          </div>
        ),
        content: (
          <div
            className={cn(
              "relative w-full h-full rounded-xl sm:rounded-2xl border-2 border-[#141414] bg-white p-1.5 sm:p-2.5",
              "flex flex-col justify-between text-left overflow-hidden",
              "shadow-[4px_6px_0_rgba(20,20,20,0.85)] group-hover:shadow-[6px_9px_0_#e52424] group-hover:border-[#e52424]",
              "transition-all duration-200",
              isVanishing && "opacity-15"
            )}
          >
            {/* Header sits in upper portion of card above bottom thumb clamp */}
            <div className="pb-1 border-b border-[#141414]/15">
              <div className="flex items-center justify-between gap-1">
                <span className="inline-flex items-center gap-1 font-mono text-[8px] sm:text-[9px] font-black text-[#e52424] tracking-wider">
                  <span className="w-1.5 h-1.5 bg-[#e52424]" />
                  <span>{project.number}</span>
                </span>
                <span className="font-mono text-[6.5px] sm:text-[7.5px] font-bold uppercase text-[#88424a] truncate">
                  {details.stamp}
                </span>
              </div>
              <h4 className="card-title-font mt-0.5 text-[10px] sm:text-[13px] font-extrabold text-[#141414] leading-tight truncate">
                {SHORT_FAN_TITLES[project.number] || project.title}
              </h4>
              <p className="font-mono text-[6px] sm:text-[7px] font-bold uppercase text-[#88424a] truncate">
                {project.category}
              </p>
            </div>

            {/* Project Art */}
            <div className="relative w-full flex-1 my-1 sm:my-1.5 rounded-lg bg-[#0a0304] border border-[#141414]/20 overflow-hidden flex items-center justify-center p-1">
              <img
                src={project.coverImage}
                alt={project.title}
                loading="eager"
                className="w-full h-full object-contain pointer-events-none select-none transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Bottom pinch zone: decorative tactile barcode where foreground thumb clamps */}
            <div className="pt-0.5 flex items-center justify-between gap-1 opacity-85">
              <div className="flex items-center gap-0.5">
                <span className="w-2.5 h-1 bg-[#141414]/80 rounded-2xs" />
                <span className="w-1.5 h-1 bg-[#e52424]" />
                <span className="w-4 h-1 bg-[#141414]/35 rounded-2xs" />
              </div>
              <ArrowUpRight
                size={11}
                className="shrink-0 text-[#e52424] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>

            {isVanishing && (
              <PixelVanishLayer seed={idx + 1} reducedMotion={reducedMotion} />
            )}
          </div>
        ),
      };
    }
  ) as [ShowcaseCardItem, ShowcaseCardItem, ShowcaseCardItem];

  return (
    <div className="relative w-full rounded-3xl border-2 border-[var(--ink)] bg-[#ffffff] shadow-[8px_8px_0_#141414] overflow-hidden select-none pt-6 sm:pt-9 pb-5 sm:pb-7 px-3 sm:px-8">
      {/* Crisp architectural dot-grid background texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(20, 20, 20, 0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* ── Section Header ── */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-3 sm:mb-5">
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
          className="mt-2.5 text-xs sm:text-sm text-[var(--muted)] font-medium max-w-xl mx-auto"
        />

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {[
            "UX Research",
            "Interactive Prototypes",
            "Design Systems",
            "Figma Component Architecture",
            "Production Ready",
          ].map((pill) => (
            <span
              key={pill}
              className="inline-block px-3 py-1 rounded-full bg-white border border-[var(--ink)]/20 text-[10px] sm:text-[11px] font-mono font-bold text-[var(--ink)] hover:border-[#e52424] hover:text-[#e52424] transition-colors"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      {/* ── Interactive Stage: 3-Layer Poker Hand Fan <-> Upfront Pixel Dossier ── */}
      <div
        className={cn(
          "relative z-10 max-w-5xl mx-auto",
          activeProject
            ? "grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 min-h-[420px] sm:min-h-[470px]"
            : "flex flex-col items-center justify-end"
        )}
      >
        <motion.div
          layout={!reducedMotion}
          transition={{ type: "spring", stiffness: 250, damping: 28 }}
          className={cn(
            "relative flex flex-col items-center justify-end w-full",
            activeProject
              ? "hidden lg:flex lg:col-span-6 lg:border-b-2 lg:border-[#141414]/15"
              : "border-b-2 border-[#141414]/15"
          )}
        >
          {/* Telemetry Deck Badge */}
          <div className="mb-1 sm:mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#fff5f5] border border-[#141414]/20 font-mono text-[10px] font-black uppercase tracking-widest text-[#141414]">
            <span className="w-2 h-2 bg-[#e52424]" />
            <span>
              {activeProject
                ? `HAND // 02 HELD · ${activeProject.number} DRAWN`
                : "PLAYING HAND // 03 CASE STUDIES READY"}
            </span>
          </div>

          <div
            className={cn(
              "w-full mx-auto pt-4 sm:pt-6",
              activeProject ? "max-w-[540px]" : "max-w-[660px]"
            )}
          >
            <CardHandShowcase cards={showcaseCards} />
          </div>
        </motion.div>

        {/* Upfront Pixel-Materialized Case Study Dossier */}
        <AnimatePresence mode="wait">
          {activeProject && activeIndex !== null && (
            <div className="lg:col-span-6 w-full flex items-center justify-center relative z-40">
              <UpfrontSpotlightCard
                key={activeProject.number}
                project={activeProject}
                index={activeIndex}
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

      {/* ── Bottom Interactive Cue ── */}
      <div className="relative z-10 mt-5 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fcf8f8] border border-neutral-300 text-neutral-600 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
          <Hand size={12} className="text-[#e52424] shrink-0" />
          {activeProject ? (
            <>
              <span className="hidden lg:inline">
                Hover or draw another card from the hand · Click Launch to view case study
              </span>
              <span className="lg:hidden">
                Use 01 / 02 / 03 above to switch · Tap Return for hand
              </span>
            </>
          ) : (
            <span>
              Hover or Tab any card to draw · Click to pull upfront &amp; inspect
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
