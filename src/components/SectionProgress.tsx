"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface SectionProgressProps {
  label: string;
  code: string;
}

export function SectionProgress({ label, code }: SectionProgressProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayPercent, setDisplayPercent] = useState("0.00000%");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "end 10%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.0001,
  });

  const scaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (v) => {
      const clamped = Math.max(0, Math.min(100, v * 100));
      setDisplayPercent(`${clamped.toFixed(5)}%`);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  return (
    <div ref={containerRef} className="mb-8 w-full select-none font-mono-tech">
      <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--soft)]">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
          <span className="text-[var(--accent)] font-black">{code}</span>
          <span>·</span>
          <span className="text-[var(--ink)] font-bold">{label}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-[var(--soft)]">
          <span>PROGRESS:</span>
          <span className="font-black text-[var(--accent)] w-24 text-right">
            {displayPercent}
          </span>
        </div>
      </div>
      <div className="section-progress-track">
        <motion.div
          className="section-progress-bar"
          style={{ scaleX }}
        />
      </div>
    </div>
  );
}
