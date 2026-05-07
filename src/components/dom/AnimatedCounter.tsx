"use client";

import { useEffect, useRef, type FC } from "react";

export interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const AnimatedCounter: FC<AnimatedCounterProps> = ({
  value,
  suffix = "",
  prefix = "",
  duration = 2000,
}) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let rafId = 0;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const current = Math.round(easeOutCubic(t) * value);
        if (el.isConnected) {
          el.textContent = `${prefix}${current}${suffix}`;
        }
        if (t < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    // Try immediate (element already in viewport)
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      start();
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              start();
              io.disconnect();
              break;
            }
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
      return () => {
        io.disconnect();
        cancelAnimationFrame(rafId);
      };
    }

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [value, duration, prefix, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}0{suffix}
    </span>
  );
};

export default AnimatedCounter;
