"use client";

import { useId } from "react";

interface PixelSectionDividerProps {
  flipped?: boolean;
  className?: string;
}

const PIXEL_CELLS: ReadonlyArray<{ x: number; y: number; opacity: number }> = [
  // Row 0 (y = 0)
  { x: 8, y: 0, opacity: 0.25 },
  { x: 40, y: 0, opacity: 0.7 },
  { x: 72, y: 0, opacity: 0.3 },
  { x: 96, y: 0, opacity: 0.85 },
  { x: 128, y: 0, opacity: 0.35 },
  { x: 152, y: 0, opacity: 0.6 },
  // Row 1 (y = 8)
  { x: 0, y: 8, opacity: 0.75 },
  { x: 16, y: 8, opacity: 1 },
  { x: 24, y: 8, opacity: 0.45 },
  { x: 48, y: 8, opacity: 1 },
  { x: 64, y: 8, opacity: 0.65 },
  { x: 80, y: 8, opacity: 0.9 },
  { x: 104, y: 8, opacity: 0.55 },
  { x: 112, y: 8, opacity: 1 },
  { x: 136, y: 8, opacity: 0.8 },
  { x: 144, y: 8, opacity: 0.4 },
  // Row 2 (y = 16)
  { x: 8, y: 16, opacity: 0.95 },
  { x: 24, y: 16, opacity: 0.8 },
  { x: 32, y: 16, opacity: 1 },
  { x: 56, y: 16, opacity: 0.9 },
  { x: 72, y: 16, opacity: 1 },
  { x: 88, y: 16, opacity: 0.5 },
  { x: 96, y: 16, opacity: 0.95 },
  { x: 120, y: 16, opacity: 1 },
  { x: 128, y: 16, opacity: 0.65 },
  { x: 152, y: 16, opacity: 0.9 },
  // Row 3 (y = 24)
  { x: 0, y: 24, opacity: 0.35 },
  { x: 32, y: 24, opacity: 0.65 },
  { x: 56, y: 24, opacity: 0.28 },
  { x: 88, y: 24, opacity: 0.75 },
  { x: 112, y: 24, opacity: 0.32 },
  { x: 144, y: 24, opacity: 0.55 },
];

/**
 * Full-width crisp square red pixel matrix divider (8x8px true-square pattern).
 */
export function PixelSectionDivider({
  flipped = false,
  className = "",
}: PixelSectionDividerProps) {
  const rawId = useId();
  const patternId = `pixel-divider-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none py-3 sm:py-4 bg-[var(--paper)] ${className}`}
    >
      <svg
        className={`block w-full h-8 ${flipped ? "-scale-y-100" : ""}`}
        shapeRendering="crispEdges"
      >
        <defs>
          <pattern
            id={patternId}
            width="160"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            {PIXEL_CELLS.map((cell, idx) => (
              <rect
                key={idx}
                x={cell.x}
                y={cell.y}
                width="8"
                height="8"
                fill="#e52424"
                fillOpacity={cell.opacity}
              />
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
