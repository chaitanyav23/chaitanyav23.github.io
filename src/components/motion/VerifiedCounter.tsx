'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface VerifiedCounterProps {
  target?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  fallback: string;
}

/**
 * Animates numeric values ONLY when a verified numeric metric is explicitly passed.
 * Immediately renders the static formatted value under prefers-reduced-motion.
 */
export function VerifiedCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  fallback,
}: VerifiedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduce = useReducedMotion();
  const [display, setDisplay] = useState(fallback);

  useEffect(() => {
    if (target === undefined || shouldReduce || !inView) {
      setDisplay(fallback);
      return;
    }

    const duration = 480;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toLocaleString('en-US');
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(fallback);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, decimals, prefix, suffix, fallback, inView, shouldReduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
