"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1400 }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Section Heading Tag */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              03 // ROLES &amp; IMPACT
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl">
              Experience
            </h2>
            <p className="mt-2 text-xs font-mono-tech uppercase text-[var(--soft)]">
              Work History &amp; Leadership
            </p>
            <div className="mt-4 flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--paper-elevated)] p-2 font-mono-tech text-[10px] text-[var(--soft)]">
              <Cpu className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>3D ASSEMBLY TRACK // CIRCUIT DOCKING</span>
            </div>
          </div>

          {/* Experience Assembly Track */}
          <div className="lg:col-span-9" style={{ transformStyle: "preserve-3d" }}>
            <div className="relative space-y-6">
              {/* Glowing vertical circuit line */}
              <div
                className="absolute left-3 top-4 bottom-4 w-0.5 hidden sm:block bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent opacity-50"
              />

              {EXPERIENCES.map((exp, idx) => {
                const isUpcoming = exp.status === "Upcoming";
                return (
                  <motion.div
                    key={exp.id}
                    initial={{
                      opacity: 0,
                      x: 100,
                      rotateY: 20,
                      z: -60,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      rotateY: 0,
                      z: 0,
                    }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      type: "spring",
                      stiffness: 110,
                      damping: 18,
                      delay: idx * 0.15,
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <TiltCard
                      className="p-6"
                      maxTilt={8}
                      style={{
                        borderColor: isUpcoming ? "var(--accent)" : "var(--border)",
                      }}
                    >
                      <div className="grid gap-4 sm:grid-cols-12 sm:items-baseline">
                        <div className="sm:col-span-4">
                          <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                            {exp.period}
                          </span>
                          <p className="font-mono-tech text-[11px] uppercase text-[var(--soft)]">
                            {exp.mode} · {exp.status}
                          </p>
                        </div>

                        <div className="sm:col-span-8">
                          <h3 className="font-display text-xl font-black uppercase tracking-tight text-[var(--ink)]">
                            {exp.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-bold text-[var(--accent)]">
                            {exp.organization}
                          </p>

                          <p className="mt-3 text-sm leading-relaxed text-[var(--soft)]">
                            {exp.summary}
                          </p>

                          <ul className="mt-3 space-y-1 text-sm text-[var(--soft)]">
                            {exp.highlights.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span className="font-bold text-[var(--accent)]">›</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded border px-2 py-0.5 font-mono-tech text-[11px] font-semibold"
                                style={{
                                  borderColor: "var(--border)",
                                  backgroundColor: "var(--paper)",
                                  color: "var(--ink)",
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
