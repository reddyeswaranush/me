"use client";

import React from "react";

interface MonogramBadgeProps {
  size?: "sm" | "lg";
}

export function MonogramBadge({ size = "lg" }: MonogramBadgeProps) {
  const isSmall = size === "sm";
  const boxClass = isSmall ? "h-9 w-9" : "h-12 w-12 sm:h-14 sm:w-14";
  const textClass = isSmall ? "text-xs tracking-[0.14em]" : "text-base sm:text-lg tracking-[0.16em]";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${boxClass}`}
      aria-label={isSmall ? undefined : "REA brand monogram"}
      aria-hidden={isSmall ? true : undefined}
    >
      <svg
        viewBox="0 0 56 56"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`rea-grad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-highlight)" stopOpacity="1" />
            <stop offset="55%" stopColor="var(--accent-secondary)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {/* Chamfered architectural plate */}
        <polygon
          points="12,2 44,2 54,12 54,44 44,54 12,54 2,44 2,12"
          fill="var(--paper-elevated)"
          stroke={`url(#rea-grad-${size})`}
          strokeWidth="1.5"
        />
        {/* Subtle inner hairline */}
        <polygon
          points="14.5,6 41.5,6 50,14.5 50,41.5 41.5,50 14.5,50 6,41.5 6,14.5"
          fill="none"
          stroke="var(--border)"
          strokeWidth="0.9"
        />
      </svg>

      <span
        className={`pointer-events-none absolute font-display font-bold leading-none ${textClass}`}
        style={{ color: "var(--accent)" }}
      >
        REA
      </span>
    </div>
  );
}
