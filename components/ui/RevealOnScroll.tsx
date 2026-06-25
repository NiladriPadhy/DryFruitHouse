'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Slide distance in px (ignored when reduced motion is on). */
  y?: number;
  as?: 'div' | 'li' | 'section' | 'article';
}

/**
 * Reveals content as it scrolls into view (opacity + gentle rise). Honors
 * reduced-motion by skipping the transform and fading only (Principle V).
 */
export function RevealOnScroll({
  children,
  className,
  delay = 0,
  y = 24,
  as = 'div',
}: RevealOnScrollProps) {
  const shouldReduce = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn(className)}
      initial={{ opacity: 0, y: shouldReduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
