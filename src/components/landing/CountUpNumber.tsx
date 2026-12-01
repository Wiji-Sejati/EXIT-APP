import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useLandingScroll';

export interface CountUpNumberProps {
  target: number;
  padZero?: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  target,
  padZero = 2,
  durationMs = 600,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(target);
  const [hasRun, setHasRun] = useState(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    const node = elRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun) {
          setHasRun(true);
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / durationMs);
            // easeOutCubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.max(1, Math.round(eased * target));
            setDisplayValue(current);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(target);
            }
          };

          requestAnimationFrame(step);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, durationMs, hasRun, prefersReduced]);

  const formatted =
    padZero > 0
      ? String(displayValue).padStart(padZero, '0')
      : String(displayValue);

  return (
    <span ref={elRef} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
