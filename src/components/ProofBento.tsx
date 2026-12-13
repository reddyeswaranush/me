"use client";

import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

export function ProofBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 15%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 22,
  });

  // 3D Car Dash Trajectory values
  const dashX = useTransform(smoothProgress, [0, 0.45], [-180, 0]);
  const dashY = useTransform(smoothProgress, [0, 0.45], [60, 0]);
  const dashZ = useTransform(smoothProgress, [0, 0.45], [140, 0]);
  const dashRotateZ = useTransform(smoothProgress, [0, 0.45], [-8, 0]);
  const gridOpacity = useTransform(smoothProgress, [0, 0.3], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1200 }}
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
              Contest ratings, national hackathons, and research publications.
            </p>
          </div>

          {/* 3D Car Dash Grid Container */}
          <motion.div
            style={{
              x: dashX,
              y: dashY,
              z: dashZ,
              rotateZ: dashRotateZ,
              opacity: gridOpacity,
              transformStyle: "preserve-3d",
            }}
            className="lg:col-span-9"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ACHIEVEMENTS.map((item) => {
                const CardWrapper = item.url ? "a" : "div";
                const linkProps = item.url
                  ? { href: item.url, target: "_blank", rel: "noopener noreferrer" }
                  : {};

                return (
                  <TiltCard key={item.id} maxTilt={14}>
                    <CardWrapper
                      {...linkProps}
                      className="group flex min-h-[13rem] flex-col justify-between p-5 text-inherit no-underline"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-[11px] font-bold uppercase text-[var(--soft)] group-hover:text-[var(--accent)]">
                            {item.codeId}
                          </span>
                          {item.url && <ArrowUpRight className="h-4 w-4" />}
                        </div>

                        <div className="mt-3 font-display text-4xl font-black tracking-tight text-[var(--ink)]">
                          {item.metric}
                        </div>

                        <h3 className="mt-1 font-display text-sm font-black uppercase tracking-tight text-[var(--ink)]">
                          {item.title}
                        </h3>

                        <p className="mt-0.5 font-mono-tech text-xs font-bold text-[var(--accent)]">
                          {item.subtitle}
                        </p>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[var(--soft)]">
                        {item.detail}
                      </p>
                    </CardWrapper>
                  </TiltCard>
                );
              })}
            </div>

            {/* Contest Highlights List */}
            <div className="mt-10 border-t-2 pt-6" style={{ borderColor: "var(--border)" }}>
              <h3 className="font-display text-lg font-black uppercase tracking-tight text-[var(--ink)]">
                Key Recognitions &amp; Milestones
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[var(--soft)]">
                <li className="flex gap-2">
                  <span className="font-bold text-[var(--accent)]">■</span>
                  <span><strong>Amazon ML Summer School 2025:</strong> Selected nationwide among the top 3.5% of 85,000+ engineering applicants.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-[var(--accent)]">■</span>
                  <span><strong>Qualcomm Snapdragon Multiverse Hackathon:</strong> Top 50 engineering team across India out of 800+ teams.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-[var(--accent)]">■</span>
                  <span><strong>Scopus-Indexed Wiley–Scrivener Book Chapter:</strong> Accepted publication on Dengue Disease Spread Prediction using Machine Learning.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-[var(--accent)]">■</span>
                  <span><strong>Social Winter of Code (SWoC) 2026:</strong> Secured Rank #29 among 4,000+ open-source contributors with 825 contribution points.</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-[var(--accent)]">■</span>
                  <span><strong>Competitive Coding Streak:</strong> 750+ solved on LeetCode with an active 350+ consecutive day streak; 300+ on Codeforces (max rating 1229 Pupil).</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
