"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { EDUCATION, MINDSET_PILLARS } from "@/data/portfolio";

export function AboutBento() {
  return (
    <section
      id="about"
      className="border-b-2 py-16 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Section Heading Tag */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              01 // PHILOSOPHY
            </span>
            <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-4xl">
              About
            </h2>
          </div>

          {/* Core Story & Philosophy */}
          <div className="lg:col-span-9">
            <p className="font-sans text-xl font-medium leading-relaxed text-[var(--ink)] sm:text-2xl">
              I approach problem-solving by first <strong className="text-[var(--accent)]">understanding the problem deeply</strong>, decomposing it into smaller components, and engineering solutions that balance theoretical rigor with production reliability.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--soft)] sm:text-lg">
              Competitive programming built my algorithmic discipline, speed, and edge-case rigor. In machine learning and data engineering, I translate those foundations into complete, maintainable applications—from vector indexing and semantic retrieval to real-time explainability and distributed pipelines.
            </p>

            {/* Mindset Pillars */}
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {MINDSET_PILLARS.map((pillar) => (
                <div
                  key={pillar.codeId}
                  className="retro-card flex flex-col justify-between p-5"
                >
                  <div>
                    <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                      {pillar.codeId}
                    </span>
                    <h3 className="mt-2 font-display text-base font-black uppercase text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--soft)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Education Box with Crisp Divider Lines */}
            <div className="mt-10 border-t-2 pt-6" style={{ borderColor: "var(--border)" }}>
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                  Academic Background
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.institution}
                    className="retro-card p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-sm font-black text-[var(--ink)]">
                        {edu.institution}
                      </h4>
                      <span className="rounded border border-current px-2 py-0.5 font-mono-tech text-xs font-bold text-[var(--accent)]">
                        {edu.metricLabel}: {edu.metricValue}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[var(--soft)]">{edu.degree}</p>
                    <p className="mt-1 font-mono-tech text-[11px] text-[var(--soft)]">
                      {edu.period} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
