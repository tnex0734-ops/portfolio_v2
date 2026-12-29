"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PenTool } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { EditorialRevealText, ScrambleRevealText } from "@/components/MotionText";

interface OrbitTool {
  name: string;
  iconName: string;
  category: string;
  color: string;
  bgTint: string;
  side: "left" | "right";
  // Generous circular arc coordinates flanking the central laptop with wide breathing room
  x: number;
  y: number;
  rotation: number;
}

// Authentic Apple MacBook Air Midnight studio hardware frame layered over a calm editorial display
function MacBookWorkstation({
  isMobile = false,
  className = "",
}: {
  isMobile?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative select-none ${
        isMobile
          ? "w-[260px] xs:w-[290px]"
          : "w-[310px] sm:w-[340px] lg:w-[375px] xl:w-[395px]"
      } aspect-[800/485] ${className}`}
    >
      {/* Screen Layer fitted behind the transparent MacBook bezel aperture (x: 9.8%..90.2%, y: 2.8%..89%) */}
      <div
        className="absolute left-[9.8%] right-[9.8%] top-[2.8%] bottom-[11%] z-10 overflow-hidden rounded-t-[6px] flex flex-col justify-between bg-[#141316]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 88%, rgba(229, 36, 36, 0.28) 0%, transparent 56%), radial-gradient(circle at 18% 22%, rgba(255, 255, 255, 0.08) 0%, transparent 48%), linear-gradient(155deg, #1b1a1f 0%, #101013 100%)",
        }}
      >
        {/* Minimalist macOS menu bar split around hardware camera notch */}
        <div className="flex items-center justify-between px-3 sm:px-4 pt-1.5 text-[7px] sm:text-[8.5px] font-medium text-white/75 tracking-tight">
          <span>taushik.space</span>
          <span className="text-white/55">Hyderabad</span>
        </div>

        {/* Clean editorial identity centerpiece */}
        <div className="flex flex-col items-center justify-center text-center px-3 my-auto">
          <div className="relative h-11 w-11 sm:h-14 sm:w-14 rounded-full overflow-hidden ring-2 ring-white/25 shadow-lg bg-[#e52424]">
            <img
              src="/mascot_avatar.png"
              alt="Taushik Chandana portrait"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="mt-2 font-sans text-[10.5px] sm:text-[13px] font-bold tracking-tight text-white">
            Taushik Chandana
          </span>
          <span className="text-[7.5px] sm:text-[9px] font-medium text-white/65 tracking-wide mt-0.5">
            UI/UX &amp; Product Designer
          </span>
        </div>

        {/* Quiet macOS frosted glass dock at screen base */}
        <div className="flex justify-center pb-1.5 sm:pb-2">
          <div className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 shadow-sm">
            <img src="/icons/figma.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
            <img src="/icons/gpt.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
            <img src="/icons/claude.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
            <img src="/icons/lovable-mark.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
            <img src="/icons/miro.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
            <img src="/icons/nextjs.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
            <img src="/icons/canva.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
            <img src="/icons/antigravity.svg" alt="" aria-hidden="true" className="h-2.5 w-2.5 sm:h-3 sm:w-3 object-contain" />
          </div>
        </div>
      </div>

      {/* Real Midnight MacBook Air hardware frame overlay */}
      <img
        src="/macbook_air_midnight.png"
        alt="Apple MacBook Air Midnight workstation"
        className="relative z-20 w-full h-full object-contain pointer-events-none drop-shadow-[0_22px_28px_rgba(20,20,22,0.28)]"
      />
    </div>
  );
}
// 8 tools arranged in an open CIRCULAR orbit flanking the laptop on LEFT and RIGHT sides
// Spacious breathing room between the laptop screen and cards (ZERO overlap, ZERO elements below)
// Vertically bounded to ensure the ENTIRE section fits in a single viewport across all screens
const TOOLS_ORBIT: OrbitTool[] = [
  // ── LEFT FLANK (Circular Arc: Elegant spacing & vertically contained) ──
  {
    name: "FIGMA",
    iconName: "Figma",
    category: "INTERFACE & PROTOTYPING",
    color: "#10b981",
    bgTint: "#f6fffb",
    side: "left",
    x: -330,
    y: -82,
    rotation: -5,
  },
  {
    name: "GPT",
    iconName: "GPT",
    category: "REASONING & PROMPTING",
    color: "#10a37f",
    bgTint: "#f3fbf7",
    side: "left",
    x: -355,
    y: -26,
    rotation: -2,
  },
  {
    name: "LOVABLE",
    iconName: "Lovable",
    category: "VIBE CODING & FULLSTACK",
    color: "#e52424",
    bgTint: "#fff9f9",
    side: "left",
    x: -355,
    y: +28,
    rotation: 2,
  },
  {
    name: "MIRO",
    iconName: "Miro",
    category: "WORKSHOPS & MAPPING",
    color: "#eab308",
    bgTint: "#fffdf0",
    side: "left",
    x: -330,
    y: +84,
    rotation: 5,
  },

  // ── RIGHT FLANK (Circular Arc: Elegant spacing & vertically contained) ──
  {
    name: "NEXT.JS",
    iconName: "Next.js",
    category: "APP ROUTER & SSR",
    color: "#141416",
    bgTint: "#fafafa",
    side: "right",
    x: 330,
    y: -82,
    rotation: 5,
  },
  {
    name: "CLAUDE",
    iconName: "Claude",
    category: "DESIGN INTELLIGENCE",
    color: "#ea580c",
    bgTint: "#fffdf9",
    side: "right",
    x: 355,
    y: -26,
    rotation: 2,
  },
  {
    name: "CANVA",
    iconName: "Canva",
    category: "VISUALS & SOCIAL",
    color: "#06b6d4",
    bgTint: "#f5fdfd",
    side: "right",
    x: 355,
    y: +28,
    rotation: -2,
  },
  {
    name: "ANTIGRAVITY",
    iconName: "Antigravity",
    category: "AGENTIC ENGINEERING",
    color: "#8b5cf6",
    bgTint: "#fbf9ff",
    side: "right",
    x: 330,
    y: +84,
    rotation: -5,
  },
];

export function ToolsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  return (
    <section
      id="tools"
      ref={containerRef}
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] flex flex-col justify-center items-center py-4 sm:py-6 bg-[#fdfdfd] overflow-hidden select-none scroll-mt-16"
    >
      {/* Background Architectural Dot Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(#d1d1d6 1.2px, transparent 1.2px), radial-gradient(#e52424 0.6px, #fdfdfd 0.6px)",
          backgroundSize: "28px 28px",
          backgroundPosition: "0 0, 14px 14px",
        }}
      />

      {/* Signature Red Dot Marker on the right flank */}
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-4 sm:right-8 md:right-12 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#e52424] pointer-events-none select-none z-0 shadow-sm"
        aria-hidden="true"
      />

      {/* ── BOLD CORNER EDGE JUNCTION WITH CONTINUOUS ROTATION ── */}
      <div className="pointer-events-none absolute top-6 left-6 sm:left-10 z-0 opacity-40 hidden sm:block" aria-hidden="true">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="relative w-12 h-12 border-2 border-[#141416]"
        >
          <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#e52424]" />
          <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#141416]" />
          <div className="absolute inset-1 border border-dashed border-[#e52424]" />
        </motion.div>
      </div>

      <div className="section-shell max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full flex flex-col items-center justify-center my-auto">
        
        {/* Section Header: Tight, perfectly proportioned for single-viewport fit */}
        <div className="text-center max-w-2xl mx-auto mb-2 sm:mb-3 lg:mb-4 shrink-0">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-extrabold tracking-tight text-[#141416] leading-[1.1]">
            <span className="font-editorial-italic font-normal block sm:inline">What </span>
            <span className="text-[#e52424] font-black italic relative inline-flex items-center gap-1 mx-1">
              Tools
              <PenTool size={20} className="inline-block text-[#e52424] -rotate-45" />
            </span>
            <span className="font-editorial-italic font-normal block sm:inline">are in my </span>
            <span className="underline decoration-[#e52424] decoration-4 underline-offset-8">
              Laptop?
            </span>
          </h2>
          <EditorialRevealText
            as="p"
            text="I use these tools to research ideas, map user journeys, prototype interfaces, and bring digital products from concept to launch."
            stagger={0.025}
            className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-[#606068] font-medium max-w-md mx-auto leading-snug"
          />
        </div>

        {/* ── DESKTOP STAGE: LAPTOP IN CENTER, TOOLS ORBIT ON LEFT & RIGHT (FIT IN 1 VIEWPORT) ── */}
        <div className="hidden md:flex relative w-full max-w-5xl mx-auto items-center justify-center min-h-[300px] lg:min-h-[330px] xl:min-h-[350px] scale-[0.86] lg:scale-[0.94] xl:scale-100 origin-center transition-transform my-auto">
          
          {/* Centered Real MacBook Workstation */}
          <div className="relative z-10 pointer-events-auto">
            <motion.div
              initial={{ y: -12, opacity: 0, scale: 0.96 }}
              animate={
                isInView
                  ? {
                      y: [0, -5, 0],
                      opacity: 1,
                      scale: 1,
                    }
                  : { y: -12, opacity: 0, scale: 0.96 }
              }
              transition={{
                opacity: { duration: 0.45 },
                scale: { type: "spring", stiffness: 90, damping: 16 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="cursor-default"
            >
              <MacBookWorkstation isMobile={false} />
            </motion.div>
          </div>

          {/* ── THE 8 TOOL PILLS: GENEROUS SPACING ON LEFT & RIGHT SIDES ── */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {TOOLS_ORBIT.map((tool, index) => {
              const isHovered = hoveredTool === tool.name;
              // Pair index for symmetrical bilateral emergence (top pair, mid-upper pair, mid-lower pair, bottom pair)
              const pairIndex = index % 4;

              return (
                <motion.div
                  key={tool.name}
                  initial={{
                    x: 0,
                    y: 0,
                    scale: 0,
                    opacity: 0,
                    rotate: 0,
                  }}
                  animate={
                    isInView
                      ? {
                          x: tool.x,
                          y: tool.y,
                          scale: isHovered ? 1.08 : 1,
                          opacity: 1,
                          rotate: isHovered ? 0 : tool.rotation,
                        }
                      : {
                          x: 0,
                          y: 0,
                          scale: 0,
                          opacity: 0,
                          rotate: 0,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 85,
                    damping: 14,
                    mass: 0.75,
                    delay: 0.12 + pairIndex * 0.08,
                  }}
                  onMouseEnter={() => setHoveredTool(tool.name)}
                  onMouseLeave={() => setHoveredTool(null)}
                  style={{
                    zIndex: isHovered ? 50 : 25,
                  }}
                  className="absolute pointer-events-auto cursor-pointer"
                >
                  <motion.div
                    whileHover={{ scale: 1.06, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border-2 border-[#141416] shadow-[3px_3px_0_#141416] hover:shadow-[5px_5px_0_#e52424] hover:border-[#e52424] transition-all duration-200 select-none whitespace-nowrap"
                    style={{
                      backgroundColor: tool.bgTint,
                    }}
                  >
                    {/* Official Brand Mark Box */}
                    <div
                      className="grid h-7 w-7 place-items-center rounded-xl border border-[#141416]/15 bg-white shrink-0 shadow-2xs"
                    >
                      <BrandIcon name={tool.iconName} colorful className="h-4 w-4 max-w-full" />
                    </div>

                    {/* Bold Name & Clean Uppercase Sub-category */}
                    <div className="flex flex-col text-left pr-1">
                      <span className="card-title-font font-extrabold text-xs sm:text-[13px] uppercase tracking-tight text-[#141416]">
                        {tool.name}
                      </span>
                      <span className="font-mono text-[8px] sm:text-[8.5px] font-bold text-[#686872] uppercase tracking-wider">
                        <ScrambleRevealText text={tool.category} trigger={isInView} delay={0.14 + pairIndex * 0.08} duration={0.42} />
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* ── MOBILE VIEW (< md): CENTERED LAPTOP WITH LEFT & RIGHT SIDES IN FULL VIEW ── */}
        <div className="md:hidden flex flex-col items-center justify-center w-full my-auto py-1">
          
          {/* Centered Compact Real MacBook */}
          <motion.div
            initial={{ y: -8, opacity: 0, scale: 0.96 }}
            animate={
              isInView
                ? { y: [0, -4, 0], opacity: 1, scale: 1 }
                : { y: -8, opacity: 0, scale: 0.96 }
            }
            transition={{
              opacity: { duration: 0.45 },
              scale: { type: "spring", stiffness: 90, damping: 16 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="mb-3 cursor-default"
          >
            <MacBookWorkstation isMobile={true} />
          </motion.div>

          {/* Symmetrical 2-column mobile grid: Left Flank & Right Flank */}
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 w-full max-w-xs px-1">
            {TOOLS_ORBIT.map((tool, idx) => (
              <motion.div
                key={`mobile-${tool.name}`}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 20, scale: 0.9 }
                }
                transition={{
                  type: "spring",
                  stiffness: 90,
                  damping: 14,
                  delay: 0.08 + idx * 0.05,
                }}
                className="flex items-center gap-2 p-1.5 rounded-xl border-2 border-[#141416] shadow-[2.5px_2.5px_0_#141416] select-none"
                style={{ backgroundColor: tool.bgTint }}
              >
                <div
                  className="grid h-6 w-6 place-items-center rounded-lg border border-[#141416]/15 bg-white shrink-0"
                >
                  <BrandIcon name={tool.iconName} colorful className="h-4 w-4 max-w-full" />
                </div>
                <div className="flex flex-col min-w-0 text-left">
                  <span className="card-title-font font-extrabold text-[11px] uppercase tracking-tight text-[#141416] truncate">
                    {tool.name}
                  </span>
                  <span className="font-mono text-[7px] font-bold text-[#686872] uppercase tracking-wider truncate">
                    {tool.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
