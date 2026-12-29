"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ShowcaseCardItem {
  id: string;
  content: React.ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
  isExtracted?: boolean;
  extractedSlot?: React.ReactNode;
}

interface CardHandShowcaseProps {
  /** Exactly 3 cards to showcase in the fanned playing-card grip */
  cards: [ShowcaseCardItem, ShowcaseCardItem, ShowcaseCardItem];
  handBackSrc?: string;
  handThumbFrontSrc?: string;
  className?: string;
}

interface FanSlotSpec {
  restRotate: number;
  hoverRotate: number;
  restXPercent: number;
  restYPercent: number;
  neighborDelta: number;
}

const FAN_SLOTS: readonly [FanSlotSpec, FanSlotSpec, FanSlotSpec] = [
  {
    restRotate: -24,
    hoverRotate: -16,
    restXPercent: -15,
    restYPercent: 1,
    neighborDelta: -5,
  },
  {
    restRotate: -5,
    hoverRotate: 0,
    restXPercent: 4,
    restYPercent: -4,
    neighborDelta: 0,
  },
  {
    restRotate: 15,
    hoverRotate: 8,
    restXPercent: 25,
    restYPercent: 3,
    neighborDelta: 5,
  },
] as const;

/**
 * 3-layer pixel-registered Human Hand Holding a 3-Card Poker Fan:
 * - z-10: Wrist, palm, and 4 back fingers cradling from behind (hand_back.png)
 * - z-20: 3 interactive fanned cardstock items anchored to the shared thumb pinch pivot
 * - z-30: Foreground thumb clamping over the front-bottom pinch point (hand_thumb_front.png)
 */
export default function CardHandShowcase({
  cards,
  handBackSrc = "/assets/card-hand/hand_back.png",
  handThumbFrontSrc = "/assets/card-hand/hand_thumb_front.png",
  className = "",
}: CardHandShowcaseProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[700px] aspect-[4/3] overflow-visible select-none",
        className
      )}
    >
      {/* LAYER 1 (z-10): Back Hand — Wrist, Palm, and 4 Curled Back Fingers */}
      <img
        src={handBackSrc}
        alt="Illustrated halftone ink human hand holding a fanned deck of three UI/UX project cards"
        loading="eager"
        className="pointer-events-none select-none absolute inset-0 z-10 h-full w-full object-contain"
      />

      {/* LAYER 2 (z-20): Fanned 3-Card Deck anchored cleanly under the Foreground Thumb Pinch Pivot */}
      <div
        className="absolute z-20"
        style={{
          left: "38%",
          top: "6%",
          width: "24%",
          height: "48%",
        }}
      >
        {cards.map((card, idx) => {
          const slot = FAN_SLOTS[idx];
          const isHovered = activeIndex === idx && !card.isExtracted;

          // Subtly part neighboring cards (+/- 6deg) when one card is inspected
          let neighborPush = 0;
          if (activeIndex !== null && activeIndex !== idx && !card.isExtracted) {
            neighborPush = idx < activeIndex ? -6 : 6;
          }

          if (card.isExtracted) {
            return (
              <div
                key={card.id}
                style={{
                  transformOrigin: "38% 92%",
                  transform: `translate(${slot.restXPercent}%, ${slot.restYPercent}%) rotate(${slot.restRotate}deg)`,
                  zIndex: 20 + idx,
                }}
                className="pointer-events-none absolute inset-0"
              >
                {card.extractedSlot}
              </div>
            );
          }

          return (
            <motion.div
              key={card.id}
              role="button"
              tabIndex={0}
              aria-label={card.ariaLabel ?? `Showcase card ${idx + 1}`}
              onClick={card.onClick}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && card.onClick) {
                  e.preventDefault();
                  card.onClick();
                }
              }}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(idx)}
              onBlur={() => setActiveIndex(null)}
              initial={
                prefersReducedMotion
                  ? {
                      rotate: slot.restRotate,
                      x: `${slot.restXPercent}%`,
                      y: `${slot.restYPercent}%`,
                      opacity: 1,
                    }
                  : {
                      rotate: -5,
                      x: "2%",
                      y: "14%",
                      opacity: 0,
                    }
              }
              animate={
                prefersReducedMotion
                  ? {
                      rotate: slot.restRotate,
                      x: `${slot.restXPercent}%`,
                      y: `${slot.restYPercent}%`,
                      scale: 1,
                      opacity: 1,
                    }
                  : {
                      rotate: isHovered
                        ? slot.hoverRotate
                        : slot.restRotate + neighborPush,
                      x: isHovered
                        ? `${slot.restXPercent}%`
                        : `${slot.restXPercent + neighborPush * 0.65}%`,
                      y: isHovered
                        ? `${slot.restYPercent - 19}%`
                        : `${slot.restYPercent}%`,
                      scale: isHovered ? 1.07 : activeIndex !== null ? 0.97 : 1,
                      opacity: 1,
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.14 }
                  : {
                      type: "spring",
                      stiffness: 350,
                      damping: 23,
                      mass: 0.8,
                    }
              }
              style={{
                transformOrigin: "38% 92%",
                zIndex: isHovered ? 25 : 20 + idx,
              }}
              className={cn(
                "group absolute inset-0 cursor-pointer rounded-xl sm:rounded-2xl",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
              )}
            >
              {card.content}
            </motion.div>
          );
        })}
      </div>

      {/* LAYER 3 (z-30): Foreground Thumb Cutout — Clamps the front-bottom pivot cleanly without blocking clicks */}
      <img
        src={handThumbFrontSrc}
        alt=""
        aria-hidden="true"
        loading="eager"
        className="pointer-events-none select-none absolute inset-0 z-30 h-full w-full object-contain"
      />
    </div>
  );
}
