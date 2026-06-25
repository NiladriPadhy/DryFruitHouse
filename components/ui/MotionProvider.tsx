'use client';

import { MotionConfig } from 'framer-motion';

/**
 * App-wide motion configuration. `reducedMotion="user"` makes Framer Motion
 * honor the OS `prefers-reduced-motion` setting (Constitution Principle V / FR-028).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
