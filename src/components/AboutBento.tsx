"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { EDUCATION, MINDSET_PILLARS } from "@/data/portfolio";

export function AboutBento() {
  return (
    <section
      id="about"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-tech text-xs uppercase tracking-widest"
            style={{ color: "var(--accent-gold)" }}
          >
            01 // ENGINEERING MINDSET & BACKGROUND
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-primary)" }}
          >
            Built on First-Principles Problem Solving
          </h2>
          <p
            className="mt-3 text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            I don&apos;t just want to train isolated models or write throwaway scripts—I aim to
            engineer complete, dependable systems that people can actually use in production.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Mindset pillars */}
          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
            {MINDSET_PILLARS.map((pillar) => (
              <article
                key={pillar.codeId}
                className="bento-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--accent-cyan)" }}
                  >
                    {pillar.codeId}
                  </span>
                  <h3
                    className="mt-2 font-display text-lg font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Education Bento Card */}
          <aside
            aria-label="Education"
            className="bento-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <GraduationCap
                  className="h-4 w-4"
                  style={{ color: "var(--accent-gold)" }}
                  aria-hidden="true"
                />
                <span
                  className="font-mono-tech text-xs uppercase tracking-wider"
                  style={{ color: "var(--accent-gold)" }}
                >
                  EDU // ACADEMIC RECORD
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.institution}
                    className="border-l-2 pl-4"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3
                        className="font-display text-sm font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {edu.institution}
                      </h3>
                      <span
                        className="shrink-0 rounded px-2 py-0.5 font-mono-tech text-xs font-semibold"
                        style={{
                          backgroundColor: "var(--accent-gold-soft)",
                          color: "var(--accent-gold)",
                        }}
                      >
                        {edu.metricLabel}: {edu.metricValue}
                      </span>
                    </div>
                    <p
                      className="mt-1 text-xs font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {edu.degree}
                    </p>
                    <p
                      className="mt-1 font-mono-tech text-[11px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {edu.period} • {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
