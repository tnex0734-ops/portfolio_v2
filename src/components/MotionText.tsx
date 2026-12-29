"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface TypeRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  speedMs?: number;
  trigger?: boolean;
  cursor?: boolean;
  cursorColor?: string;
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3" | "h4";
}

/**
 * Layout-locked typewriter reveal: reserves final dimensions in an invisible
 * layer so multi-line wraps never jitter while characters type in.
 */
export function TypeRevealText({
  text,
  className,
  delay = 0,
  speedMs = 28,
  trigger,
  cursor = true,
  cursorColor = "#e52424",
  as: Tag = "span",
}: TypeRevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const shouldStart = trigger !== undefined ? trigger : inView;

  const [visibleCount, setVisibleCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(text.length);
      setDone(true);
      return;
    }
    if (!shouldStart) {
      setVisibleCount(0);
      setDone(false);
      return;
    }

    setVisibleCount(0);
    setDone(false);

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const startTimeout = setTimeout(() => {
      let current = 0;
      intervalId = setInterval(() => {
        current += 1;
        setVisibleCount(current);
        if (current >= text.length) {
          if (intervalId) clearInterval(intervalId);
          setDone(true);
        }
      }, speedMs);
    }, Math.max(0, delay * 1000));

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, shouldStart, delay, speedMs, prefersReducedMotion]);

  const Wrapper = Tag as React.ElementType;

  return (
    <Wrapper ref={ref} className={cn("relative inline-grid align-baseline", className)}>
      <span className="sr-only">{text}</span>
      {/* Layer 1: reserves final layout bounds with zero shift */}
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 opacity-0 pointer-events-none select-none"
      >
        {text}
      </span>
      {/* Layer 2: live typed characters + blinking drafting cursor */}
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {prefersReducedMotion ? text : text.slice(0, visibleCount)}
        {cursor && shouldStart && !done && !prefersReducedMotion && (
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.55, repeat: Infinity, ease: "linear" }}
            className="inline-block w-[0.14em] h-[0.9em] ml-[0.06em] align-[-0.08em]"
            style={{ backgroundColor: cursorColor }}
          />
        )}
      </span>
    </Wrapper>
  );
}

interface EditorialRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: boolean;
  as?: "span" | "p" | "div" | "h2" | "h3" | "h4";
}

/**
 * Masked word-by-word upward slide reveal modeled after Motion Primitives TextEffect.
 */
export function EditorialRevealText({
  text,
  className,
  delay = 0,
  stagger = 0.032,
  trigger,
  as: Tag = "p",
}: EditorialRevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const shouldReveal = trigger !== undefined ? trigger : inView;
  const words = text.split(" ");
  const Wrapper = Tag as React.ElementType;

  if (prefersReducedMotion) {
    return <Wrapper className={className}>{text}</Wrapper>;
  }

  return (
    <Wrapper ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="inline-block overflow-hidden align-bottom py-[0.06em] -my-[0.06em]">
              <motion.span
                className="inline-block"
                initial={{ y: "105%", opacity: 0 }}
                animate={
                  shouldReveal
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={{
                  duration: 0.45,
                  delay: delay + idx * stagger,
                  ease: EDITORIAL_EASE,
                }}
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </Wrapper>
  );
}

interface ScrambleRevealTextProps {
  text: string;
  className?: string;
  duration?: number;
  speed?: number;
  trigger?: boolean;
  delay?: number;
}

const SCRAMBLE_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#•";

/**
 * Rapid monospace character-scramble lock-in modeled after Motion Primitives TextScramble.
 */
export function ScrambleRevealText({
  text,
  className,
  duration = 0.48,
  speed = 0.032,
  trigger,
  delay = 0,
}: ScrambleRevealTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const shouldStart = trigger !== undefined ? trigger : inView;
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion || !shouldStart) {
      setDisplay(text);
      return;
    }

    const totalSteps = Math.max(1, Math.round(duration / speed));
    let step = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        step += 1;
        const progress = step / totalSteps;
        let next = "";
        for (let i = 0; i < text.length; i += 1) {
          const ch = text[i];
          if (ch === " " || ch === "/" || ch === "•" || ch === "-") {
            next += ch;
          } else if (progress * text.length > i) {
            next += ch;
          } else {
            next +=
              SCRAMBLE_CHARSET[
                Math.floor(Math.random() * SCRAMBLE_CHARSET.length)
              ];
          }
        }
        setDisplay(next);

        if (step >= totalSteps) {
          if (intervalId) clearInterval(intervalId);
          setDisplay(text);
        }
      }, speed * 1000);
    }, Math.max(0, delay * 1000));

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, shouldStart, duration, speed, delay, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
