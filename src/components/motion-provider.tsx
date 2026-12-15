"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Respects system reduced-motion preferences across all motion/react animations. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
