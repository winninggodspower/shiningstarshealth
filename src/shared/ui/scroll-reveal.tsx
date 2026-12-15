"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "left";
  as?: "div" | "li";
}

/** Smooth motion/react viewport reveal respecting global reduced-motion settings. */
export function ScrollReveal({
  children,
  className,
  delayMs = 0,
  direction = "up",
  as = "div",
}: ScrollRevealProps) {
  const initial = {
    opacity: 0,
    y: direction === "up" ? 26 : 12,
    x: direction === "left" ? -18 : 0,
    filter: "blur(4px)",
  };

  const whileInView = {
    opacity: 1,
    y: 0,
    x: 0,
    filter: "blur(0px)",
  };

  const transition = {
    duration: 0.55,
    delay: delayMs / 1000,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  const viewport = { once: true, amount: 0.2 as const };

  if (as === "li") {
    return (
      <motion.li
        initial={initial}
        whileInView={whileInView}
        viewport={viewport}
        transition={transition}
        className={className}
      >
        {children}
      </motion.li>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
