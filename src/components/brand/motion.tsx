"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-70px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({
  value,
  format = (v) => Math.round(v).toLocaleString("ru-RU"),
  duration = 1.4,
  className,
}: {
  value: number;
  format?: (value: number) => string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format(reduce ? value : display)}
    </span>
  );
}

export function Marquee({
  items,
  className,
  itemClassName,
  speed = 34,
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const line = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className="flex w-max items-center gap-10 will-change-transform"
        style={reduce ? undefined : { animation: `oborot-marquee ${speed}s linear infinite` }}
      >
        {line.map((item, i) => (
          <span key={`${item}-${i}`} className={cn("flex items-center gap-10 whitespace-nowrap", itemClassName)}>
            {item}
            <span aria-hidden className="inline-block h-1 w-1 rounded-full bg-current opacity-40" />
          </span>
        ))}
      </div>
      <style>{`@keyframes oborot-marquee { to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}
