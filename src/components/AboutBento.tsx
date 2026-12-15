"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { GraduationCap, Brain, Target, Compass, Sparkle } from "lucide-react";
import { motion } from "framer-motion";
import { EDUCATION, MINDSET_PILLARS, SITE_CONFIG } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

export function AboutBento() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1400 }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Section Heading Tag */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              01 // BIOGRAPHY
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl">
              About
            </h2>
            <p className="mt-2 text-xs font-mono-tech uppercase text-[var(--soft)]">
              Engineering Mindset &amp; Education
            </p>
            <div className="mt-4 flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--paper-elevated)] p-2 font-mono-tech text-[10px] text-[var(--soft)]">
              <Sparkle className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>3D ISOMETRIC PORTRAIT // UNFOLD TILES</span>
            </div>
          </div>

          {/* Core Content Layout with Portrait Photo */}
          <div className="lg:col-span-9" style={{ transformStyle: "preserve-3d" }}>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left text column */}
              <motion.div
                initial={{ opacity: 0, y: 40, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="lg:col-span-7"
                style={{ transformStyle: "preserve-3d" }}
              >
                <p className="font-sans text-xl font-medium leading-snug text-[var(--ink)] sm:text-2xl">
                  I&apos;m a Computer Science undergraduate at <strong className="underline decoration-[var(--accent)] decoration-2 underline-offset-4">{SITE_CONFIG.college}</strong> (graduating in 2027) and a competitive programmer, engineering reliable{" "}
                  <span className="font-bold text-[var(--accent)]">practical AI/ML systems</span>,{" "}
                  <span className="font-bold text-[var(--accent)]">data pipelines</span>, and high-performance software.
                </p>

                <p className="mt-4 text-base leading-relaxed text-[var(--soft)] sm:text-lg">
                  I approach problem-solving by first understanding the problem deeply, breaking it into smaller components, and engineering solutions that balance theoretical algorithms with production maintainability. Competitive programming built my problem-solving discipline and edge-case rigor; working on AI/ML systems taught me how to turn models into complete, reliable products people can actually use.
                </p>

                <p className="mt-3 text-sm font-mono-tech text-[var(--soft)]">
                  Upcoming Data Engineering Intern &amp; SDE Trainee at <strong>Sigmoid Analytics</strong> (Starting January 2027) · NIT Agartala B.Tech CSE (CGPA 8.82).
                </p>

                {/* Education Record */}
                <div className="mt-8 border-t-2 pt-6" style={{ borderColor: "var(--border)" }}>
                  <div className="mb-4 flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                    <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                      Academic Background
                    </span>
                  </div>

                  <div className="space-y-3">
                    {EDUCATION.map((edu, eduIdx) => (
                      <motion.div
                        key={edu.institution}
                        initial={{ opacity: 0, x: -50, rotateY: 15 }}
                        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{
                          type: "spring",
                          stiffness: 110,
                          damping: 18,
                          delay: eduIdx * 0.15,
                        }}
                      >
                        <TiltCard className="p-4" maxTilt={10}>
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-display text-sm font-black text-[var(--ink)]">
                                {edu.institution}
                              </h3>
                              <p className="text-xs font-semibold text-[var(--soft)]">{edu.degree}</p>
                              <p className="font-mono-tech text-[11px] text-[var(--soft)]">
                                {edu.period} · {edu.location}
                              </p>
                            </div>
                            <span className="rounded border-2 border-[var(--border)] bg-[var(--paper)] px-2.5 py-1 font-mono-tech text-xs font-black text-[var(--accent)]">
                              {edu.metricLabel}: {edu.metricValue}
                            </span>
                          </div>
                        </TiltCard>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right: Portrait Photo with 3D Depth Isometric Frame */}
              <motion.div
                initial={{ opacity: 0, rotateY: -35, rotateX: 18, z: -100, scale: 0.85 }}
                whileInView={{ opacity: 1, rotateY: 0, rotateX: 0, z: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 90, damping: 16, mass: 0.9 }}
                style={{ transformStyle: "preserve-3d" }}
                className="flex flex-col items-center lg:col-span-5 lg:items-end"
              >
                <TiltCard maxTilt={18} className="p-3">
                  <div className="relative overflow-hidden rounded border-2 border-[var(--border)] bg-[var(--paper-elevated)] p-1">
                    <Image
                      src="/images/eswar.jpg"
                      alt="Reddy Eswar Anush"
                      width={320}
                      height={420}
                      priority
                      className="rounded object-cover shadow-[6px_6px_0px_var(--border)]"
                    />
                    <div className="mt-3 text-center font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                      Reddy Eswar Anush
                    </div>
                    <div className="text-center font-mono-tech text-[11px] text-[var(--soft)]">
                      NIT Agartala · Class of 2027
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </div>

            {/* Mindset Pillars with 3D Unfold Animation */}
            <div
              className="mt-12 grid gap-5 border-t-2 pt-8 sm:grid-cols-3"
              style={{ borderColor: "var(--border)", transformStyle: "preserve-3d" }}
            >
              {MINDSET_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.codeId}
                  initial={{ opacity: 0, rotateX: -65, y: 50 }}
                  whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 110,
                    damping: 16,
                    delay: idx * 0.12,
                  }}
                  style={{ transformStyle: "preserve-3d", transformOrigin: "top center" }}
                >
                  <TiltCard className="h-full p-5" maxTilt={14}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                        {pillar.codeId}
                      </span>
                      {idx === 0 ? (
                        <Brain className="h-4 w-4 text-[var(--accent)]" />
                      ) : idx === 1 ? (
                        <Target className="h-4 w-4 text-[var(--accent)]" />
                      ) : (
                        <Compass className="h-4 w-4 text-[var(--accent)]" />
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-base font-black uppercase text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--soft)]">
                      {pillar.description}
                    </p>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
