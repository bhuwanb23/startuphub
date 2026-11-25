"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

function format(value: number, decimals: number, prefix: string, suffix: string) {
  return `${prefix}${value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;
}

/* Counts up to a published figure using Indian digit grouping (2,62,000),
   which `CountUp` in @/components/motion does not do.

   The span renders the real figure on the server, so the number is correct
   without JavaScript and never flashes: it only animates when the counter
   starts below the fold, and only ever towards the published value. */
export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const visibleAtMount = useRef<boolean | null>(null);

  useEffect(() => {
    if (visibleAtMount.current !== null) return;
    const rect = ref.current?.getBoundingClientRect();
    visibleAtMount.current = rect ? rect.top < window.innerHeight : false;
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const write = (v: number) => {
      el.textContent = format(v, decimals, prefix, suffix);
    };

    if (reduce || visibleAtMount.current) {
      write(value);
      return;
    }
    if (!inView) {
      write(0);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: write,
    });
    return () => controls.stop();
  }, [inView, value, decimals, prefix, suffix, reduce]);

  return (
    <span ref={ref} className={className}>
      {format(value, decimals, prefix, suffix)}
    </span>
  );
}
