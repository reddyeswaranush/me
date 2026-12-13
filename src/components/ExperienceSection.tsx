"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { EXPERIENCES } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 15%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
  });

  const xOffset = useTransform(smoothProgress, [0, 0.4], [-80, 0]);
  const rotateY = useTransform(smoothProgress, [0, 0.4], [15, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.3], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1200 }}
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
          </div>

          {/* Experience Assembly Track */}
          <motion.div
            style={{ x: xOffset, rotateY, opacity, transformStyle: "preserve-3d" }}
            className="lg:col-span-9"
          >
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => {
                const isUpcoming = exp.status === "Upcoming";
                return (
                  <TiltCard
                    key={exp.id}
                    className="p-6"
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
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
