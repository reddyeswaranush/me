"use client";

import React, { useRef } from "react";
import { ArrowUpRight, Gauge } from "lucide-react";
import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";
import { AnimatedMetric } from "./AnimatedMetric";

const CAR_TRAJECTORIES = [
  {
    // Car 0: LeetCode - Dashing in from left lane
    initial: { x: -340, y: 30, z: 120, rotateZ: -12, skewX: -8, opacity: 0 },
    inView: { x: 0, y: 0, z: 0, rotateZ: 0, skewX: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 130, damping: 15, mass: 0.8, delay: 0.05 },
    laneLabel: "LANE // 01 · ACCELERATING",
  },
  {
    // Car 1: Amazon MLSS - Overtaking from center-top
    initial: { x: 30, y: -260, z: 180, rotateX: 35, opacity: 0 },
    inView: { x: 0, y: 0, z: 0, rotateX: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 125, damping: 15, mass: 0.8, delay: 0.15 },
    laneLabel: "LANE // 02 · HIGH OVERTAKE",
  },
  {
    // Car 2: Scopus - Right lane turbo
    initial: { x: 340, y: -25, z: 140, rotateZ: 14, skewX: 10, opacity: 0 },
    inView: { x: 0, y: 0, z: 0, rotateZ: 0, skewX: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 130, damping: 15, mass: 0.8, delay: 0.25 },
    laneLabel: "LANE // 03 · TURBO INLET",
  },
  {
    // Car 3: Qualcomm - Drift entry from bottom-left
    initial: { x: -280, y: 180, z: 100, rotateZ: -10, skewX: -6, opacity: 0 },
    inView: { x: 0, y: 0, z: 0, rotateZ: 0, skewX: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 130, damping: 15, mass: 0.8, delay: 0.35 },
    laneLabel: "LANE // 04 · DRIFT APEX",
  },
  {
    // Car 4: Codeforces - Center launch with depth plunge
    initial: { y: -200, z: 320, scale: 1.3, rotateY: 22, opacity: 0 },
    inView: { y: 0, z: 0, scale: 1, rotateY: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 140, damping: 16, mass: 0.9, delay: 0.45 },
    laneLabel: "LANE // 05 · FULL THROTTLE",
  },
  {
    // Car 5: SWoC - Speed slide from bottom-right
    initial: { x: 280, y: 180, z: 100, rotateZ: 10, skewX: 8, opacity: 0 },
    inView: { x: 0, y: 0, z: 0, rotateZ: 0, skewX: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 130, damping: 15, mass: 0.8, delay: 0.55 },
    laneLabel: "LANE // 06 · GRID LOCK",
  },
];

export function ProofBento() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1400 }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Section Heading Tag */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              04 // RATINGS &amp; BENCHMARKS
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl">
              Coding
            </h2>
            <p className="mt-2 text-sm text-[var(--soft)]">
              Competitive programming, national hackathons, and research publications.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--paper-elevated)] p-2 font-mono-tech text-[10px] text-[var(--soft)]">
              <Gauge className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>3D VELOCITY DOCK // SPRING OVERLAP</span>
            </div>
          </div>

          {/* 3D Car Dash Grid Container */}
          <div
            className="grid gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3"
            style={{ transformStyle: "preserve-3d" }}
          >
            {ACHIEVEMENTS.map((item, idx) => {
              const trajectory = CAR_TRAJECTORIES[idx % CAR_TRAJECTORIES.length];
              const CardWrapper = item.url ? "a" : "div";
              const linkProps = item.url
                ? { href: item.url, target: "_blank", rel: "noopener noreferrer" }
                : {};

              return (
                <motion.div
                  key={item.id}
                  initial={trajectory.initial}
                  whileInView={trajectory.inView}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={trajectory.transition}
                  style={{ transformStyle: "preserve-3d" }}
                  className="h-full"
                >
                  <TiltCard maxTilt={14} className="h-full">
                    <CardWrapper
                      {...linkProps}
                      className="group flex h-full min-h-[14rem] flex-col justify-between p-5 text-inherit no-underline"
                    >
                      <div>
                        {/* Speed Lane Indicator */}
                        <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--border)" }}>
                          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                            {trajectory.laneLabel}
                          </span>
                          {item.url && <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                        </div>

                        {/* Metric with Dynamic Counter */}
                        <div className="mt-4 font-display text-4xl font-black tracking-tight text-[var(--ink)] sm:text-5xl">
                          <AnimatedMetric value={item.metric} />
                        </div>

                        <h3 className="mt-2 font-display text-sm font-black uppercase tracking-tight text-[var(--ink)]">
                          {item.title}
                        </h3>

                        <p className="mt-1 font-mono-tech text-xs font-bold text-[var(--accent)]">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 border-t pt-3" style={{ borderColor: "var(--border)" }}>
                        <p className="text-xs leading-relaxed text-[var(--soft)]">
                          {item.detail}
                        </p>
                      </div>
                    </CardWrapper>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
