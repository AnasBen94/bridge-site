"use client";

import { MotionConfig } from "framer-motion";

/* Les animations respectent le réglage « réduire les animations » du visiteur. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
