"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsMatrix() {
  const sectionRef = useRef<HTMLElement>(null);

  // Keep a running global index so each skill gets a staggered drop & unique physics trajectory
  let runningIndex = 0;

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1400 }}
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
            <div className="mt-4 flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--paper-elevated)] p-2 font-mono-tech text-[10px] text-[var(--soft)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>3D GRAVITY DROP // KINETIC SETTLE</span>
            </div>
          </div>

          {/* Definition List & 3D Falling Skill Badges */}
          <div className="lg:col-span-9" style={{ transformStyle: "preserve-3d" }}>
            <div className="space-y-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.codeId}
                  className="grid gap-3 border-t-2 pt-5 first:border-t-0 sm:grid-cols-12"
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

                  <div
                    className="flex flex-wrap gap-2.5 sm:col-span-8"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {group.items.map((skill) => {
                      const idx = runningIndex++;
                      // Deterministic pseudo-random physics trajectory for each skill badge
                      const dropHeight = -160 - ((idx * 43) % 180); // -160px to -340px
                      const driftX = ((idx * 31) % 90) - 45;       // -45px to +45px
                      const tumbleRotateZ = ((idx * 53) % 80) - 40; // -40deg to +40deg
                      const tumbleRotateX = 20 + ((idx * 29) % 50); // 20deg to 70deg
                      const tumbleRotateY = ((idx * 37) % 60) - 30; // -30deg to +30deg

                      return (
                        <motion.span
                          key={skill}
                          initial={{
                            y: dropHeight,
                            x: driftX,
                            rotateZ: tumbleRotateZ,
                            rotateX: tumbleRotateX,
                            rotateY: tumbleRotateY,
                            scale: 0.8,
                            opacity: 0,
                          }}
                          whileInView={{
                            y: 0,
                            x: 0,
                            rotateZ: 0,
                            rotateX: 0,
                            rotateY: 0,
                            scale: 1,
                            opacity: 1,
                          }}
                          viewport={{ once: false, amount: 0.15 }}
                          transition={{
                            type: "spring" as const,
                            stiffness: 95,
                            damping: 12,
                            mass: 0.7,
                            bounce: 0.42,
                            delay: (idx % 8) * 0.04 + Math.floor(idx / 8) * 0.06,
                          }}
                          whileHover={{
                            scale: 1.15,
                            z: 30,
                            rotateZ: idx % 2 === 0 ? 3 : -3,
                            boxShadow: "4px 4px 0px var(--ink)",
                            transition: { duration: 0.15 },
                          }}
                          style={{
                            transformStyle: "preserve-3d",
                            borderColor: "var(--border)",
                            backgroundColor: "var(--paper-elevated)",
                            color: "var(--ink)",
                          }}
                          className="cursor-pointer select-none rounded border-2 px-3 py-1 font-mono-tech text-xs font-bold transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                        >
                          {skill}
                        </motion.span>
                      );
                    })}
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
