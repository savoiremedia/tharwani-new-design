"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Global framer-motion configuration.
 * `reducedMotion="user"` disables transform-based animations for visitors
 * with prefers-reduced-motion enabled while keeping opacity fades.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
