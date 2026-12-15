"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/portfolio";
import { TimelineDot, TimelineLine, useProg } from "./Scroll";

export function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);
  const p = useProg(ref, ["start 0.55", "end 0.8"]);

  return (
    <section
      ref={ref}
      id="experience"
      className="border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)" }}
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

          {/* Experience Rows */}
          <div className="lg:col-span-9">
            <div className="relative space-y-4">
              <TimelineLine p={p} />
              {EXPERIENCES.map((exp, i) => {
                const isUpcoming = exp.status === "Upcoming";
                return (
                  <div key={exp.id} className="relative">
                  <TimelineDot p={p} at={(i / EXPERIENCES.length) * 0.85} />
                  <motion.div
                    className="retro-card p-6"
                    initial={{ opacity: 0, x: -100, rotateY: 15, z: -40 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0, z: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      borderColor: isUpcoming ? "var(--accent)" : "var(--border)",
                      transformStyle: "preserve-3d",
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
                  </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
