"use client";

import React from "react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionProgress } from "./SectionProgress";

export function ExperienceSection() {

  return (
    <section
      id="experience"
      className="border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Continuous Section Scroll Progress */}
        <SectionProgress label="Industry, Open Source & Leadership" code="SEC // 03" />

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
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => {
                const isUpcoming = exp.status === "Upcoming";
                return (
                  <div
                    key={exp.id}
                    className="retro-card p-6"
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
