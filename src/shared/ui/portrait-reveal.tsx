"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface PortraitRevealProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

/**
 * Calm editorial portrait entrance.
 * Above-the-fold heroes animate immediately from a visible baseline;
 * lower sections settle cleanly when scrolled into view.
 */
export function PortraitReveal({
  children,
  className,
  immediate = false,
}: PortraitRevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0.25, y: 16, scale: 0.975 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FloatingBadgeRevealProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/** Staggered follow-through entrance for floating portrait credential/access tags. */
export function FloatingBadgeReveal({
  children,
  className,
  immediate = false,
  delay = 0.18,
}: FloatingBadgeRevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
