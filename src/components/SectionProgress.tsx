"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface SectionProgressProps {
  label: string;
  code: string;
}

export function SectionProgress({ label, code }: SectionProgressProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "end 10%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const percent = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const scaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="mb-6 w-full select-none">
      <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--soft)]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
          <span className="text-[var(--accent)]">{code}</span> · {label}
        </span>
        <div className="flex items-center gap-1.5">
          <span>PROGRESS:</span>
          <motion.span className="text-[var(--ink)] font-black">
            {percent}
          </motion.span>
        </div>
      </div>
      <div className="mt-2 section-progress-track">
        <motion.div
          className="section-progress-bar"
          style={{ scaleX }}
        />
      </div>
    </div>
  );
}
