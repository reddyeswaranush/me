"use client";

import React from "react";
import { Briefcase } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-tech text-xs uppercase tracking-widest"
            style={{ color: "var(--accent-gold)" }}
          >
            03 // EXPERIENCE & LEADERSHIP
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-primary)" }}
          >
            Industry, Open Source & Community
          </h2>
          <p className="mt-3 text-base" style={{ color: "var(--text-secondary)" }}>
            Chronological highlights spanning upcoming data engineering &amp; SDE work, analytics
            pipelines, open-source contributions, and technical leadership.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {EXPERIENCES.map((exp) => {
            const isUpcoming = exp.status === "Upcoming";
            return (
              <article
                key={exp.id}
                className="bento-card flex flex-col justify-between rounded-2xl p-6"
                style={{
                  borderColor: isUpcoming ? "var(--border-strong)" : undefined,
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-[11px] uppercase tracking-wider"
                      style={{
                        color: isUpcoming ? "var(--accent-emerald)" : "var(--accent-cyan)",
                      }}
                    >
                      {exp.codeId}
                    </span>
                    <span
                      className="rounded-md px-2.5 py-0.5 font-mono-tech text-[11px]"
                      style={{
                        backgroundColor: isUpcoming
                          ? "var(--accent-emerald-soft)"
                          : "var(--bg-surface-elevated)",
                        color: isUpcoming ? "var(--accent-emerald)" : "var(--text-muted)",
                      }}
                    >
                      {exp.period} • {exp.mode}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start gap-2.5">
                    <Briefcase
                      className="mt-1 h-4 w-4 shrink-0"
                      style={{ color: "var(--accent-gold)" }}
                      aria-hidden="true"
                    />
                    <div>
                      <h3
                        className="font-display text-lg font-bold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {exp.role}
                      </h3>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "var(--accent-gold)" }}
                      >
                        {exp.organization}
                      </p>
                    </div>
                  </div>

                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {exp.summary}
                  </p>

                  <ul
                    className="mt-3 space-y-2 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span style={{ color: "var(--accent-gold)" }} aria-hidden="true">
                          ›
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border px-2 py-0.5 font-mono-tech text-[11px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
