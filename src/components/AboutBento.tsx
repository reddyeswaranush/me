"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { GraduationCap, Brain, Target, Compass } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { EDUCATION, MINDSET_PILLARS, SITE_CONFIG } from "@/data/portfolio";
import { PhotoReveal, ScrollWords } from "./Scroll";

export function AboutBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Continuous animation values that build as you traverse the section
  const yOffset = useTransform(smoothProgress, [0, 0.5, 1], [30, 0, -20]);
  const photoRotate = useTransform(smoothProgress, [0.1, 0.5, 0.9], [-2, 0, 2]);
  const pillarOpacity = useTransform(smoothProgress, [0.15, 0.45], [0.6, 1]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)" }}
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
          </div>

          {/* Core Content Layout with Portrait Photo */}
          <div className="lg:col-span-9">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left text column */}
              <motion.div style={{ y: yOffset, transformStyle: "preserve-3d" }} initial={{ opacity: 0, x: -35, z: -60 }} whileInView={{ opacity: 1, x: 0, z: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-7">
                <p className="font-sans text-xl font-medium leading-snug text-[var(--ink)] sm:text-2xl">
                  I&apos;m a Computer Science undergraduate at <strong className="underline decoration-[var(--accent)] decoration-2 underline-offset-4">{SITE_CONFIG.college}</strong> (graduating in 2027) and a competitive programmer, engineering reliable{" "}
                  <span className="font-bold text-[var(--accent)]">practical AI/ML systems</span>,{" "}
                  <span className="font-bold text-[var(--accent)]">data pipelines</span>, and high-performance software.
                </p>

                <ScrollWords className="mt-4 text-base leading-relaxed text-[var(--soft)] sm:text-lg" text={"I approach problem-solving by first understanding the problem deeply, breaking it into smaller components, and engineering solutions that balance theoretical algorithms with production maintainability. Competitive programming built my problem-solving discipline and edge-case rigor; working on AI/ML systems taught me how to turn models into complete, reliable products people can actually use."} />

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
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.institution}
                        className="retro-card flex items-center justify-between p-4"
                      >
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
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right: Portrait Photo matching Vidhi's styling */}
              <motion.div
                style={{ rotate: photoRotate, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, rotateY: -25, z: -60 }}
                whileInView={{ opacity: 1, rotateY: 0, z: 50 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center lg:col-span-5 lg:items-end"
              >
                <div className="relative">
                  <PhotoReveal>
<Image
                    src="/images/eswar.jpg"
                    alt="Reddy Eswar Anush"
                    width={340}
                    height={440}
                    priority
                    className="portrait-frame"
                  />
</PhotoReveal>
                  <div
                    className="mt-3 text-center font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--ink)]"
                  >
                    Reddy Eswar Anush
                  </div>
                  <div className="text-center font-mono-tech text-[11px] text-[var(--soft)]">
                    NIT Agartala · Class of 2027
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Mindset Pillars */}
            <motion.div
              style={{ opacity: pillarOpacity, borderColor: "var(--border)" }}
              initial={{ opacity: 0, y: 35, z: -40 }}
              whileInView={{ opacity: 1, y: 0, z: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, staggerChildren: 0.12 }}
              className="mt-12 grid gap-5 border-t-2 pt-8 sm:grid-cols-3"
            >
              {MINDSET_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.codeId}
                  className="retro-card flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                        {pillar.codeId}
                      </span>
                      {idx === 0 ? <Brain className="h-4 w-4 text-[var(--accent)]" /> : idx === 1 ? <Target className="h-4 w-4 text-[var(--accent)]" /> : <Compass className="h-4 w-4 text-[var(--accent)]" />}
                    </div>
                    <h3 className="mt-2 font-display text-base font-black uppercase text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--soft)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
