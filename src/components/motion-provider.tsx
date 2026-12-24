"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";

/** Drops transform animations (keeps fades) when the OS asks for reduced motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
