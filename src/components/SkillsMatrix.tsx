"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsMatrix() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 15%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
  });

  // 3D Gravity fall & assemble transforms
  const skillY = useTransform(smoothProgress, [0, 0.45], [-50, 0]);
  const skillRotateX = useTransform(smoothProgress, [0, 0.45], [35, 0]);
  const skillRotateY = useTransform(smoothProgress, [0, 0.45], [-20, 0]);
  const skillOpacity = useTransform(smoothProgress, [0, 0.3], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1200 }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Section Heading Tag */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              05 // TECHNICAL ARSENAL
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl">
              Skills
            </h2>
            <p className="mt-2 text-sm text-[var(--soft)]">
              Tools, frameworks, and core engineering fundamentals.
            </p>
          </div>

          {/* Definition List & 3D Falling Skill Badges */}
          <div className="lg:col-span-9">
            <div className="space-y-6">
              {SKILL_GROUPS.map((group, groupIdx) => (
                <div
                  key={group.codeId}
                  className="grid gap-2 border-t-2 pt-4 first:border-t-0 sm:grid-cols-12"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                      {group.codeId}
                    </span>
                    <h3 className="font-display text-base font-black uppercase tracking-tight text-[var(--ink)]">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:col-span-8">
                    {group.items.map((skill, itemIdx) => (
                      <motion.span
                        key={skill}
                        style={{
                          y: skillY,
                          rotateX: skillRotateX,
                          rotateY: skillRotateY,
                          opacity: skillOpacity,
                          transformStyle: "preserve-3d",
                          borderColor: "var(--border)",
                          backgroundColor: "var(--paper-elevated)",
                          color: "var(--ink)",
                        }}
                        transition={{
                          delay: groupIdx * 0.08 + itemIdx * 0.03,
                        }}
                        className="rounded border-2 px-3 py-1 font-mono-tech text-xs font-bold transition-all hover:translate-y-[-3px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white hover:shadow-[4px_4px_0px_var(--ink)]"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
