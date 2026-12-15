"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface AnimatedMetricProps {
  value: string;
  className?: string;
}

export function AnimatedMetric({ value, className = "" }: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!isInView) {
      setDisplayValue("0");
      return;
    }

    // Parse various metric formats
    // e.g. "750+", "Top 3.5%", "Accepted", "Top 50", "1229", "#29"
    if (value === "Accepted") {
      let step = 0;
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const interval = setInterval(() => {
        step++;
        if (step > 6) {
          setDisplayValue("Accepted");
          clearInterval(interval);
        } else {
          setDisplayValue(
            Array.from({ length: 8 })
              .map(() => chars[Math.floor(Math.random() * chars.length)])
              .join("")
          );
        }
      }, 50);
      return () => clearInterval(interval);
    }

    // Check for number patterns
    const match = value.match(/^(Top\s*|#)?(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1] || "";
    const targetNum = parseFloat(match[2]);
    const suffix = match[3] || "";
    const isFloat = match[2].includes(".");

    const duration = 1200; // ms
    const startTime = performance.now();

    const animateNumber = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = targetNum * easeProgress;

      setDisplayValue(
        `${prefix}${isFloat ? currentVal.toFixed(1) : Math.round(currentVal)}${suffix}`
      );

      if (progress < 1) {
        requestAnimationFrame(animateNumber);
      } else {
        setDisplayValue(value);
      }
    };

    const animId = requestAnimationFrame(animateNumber);
    return () => cancelAnimationFrame(animId);
  }, [isInView, value]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}
