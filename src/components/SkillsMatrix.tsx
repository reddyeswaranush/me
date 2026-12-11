"use client";

import React from "react";
import { Cpu } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-tech text-xs uppercase tracking-widest"
            style={{ color: "var(--accent-gold)" }}
          >
            05 // TECHNICAL CAPABILITIES
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-primary)" }}
          >
            Core Stack &amp; Engineering Toolkit
          </h2>
          <p className="mt-3 text-base" style={{ color: "var(--text-secondary)" }}>
            Categorized tools and domains applied across internships, competitions, and deployed
            projects.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <article key={group.codeId} className="bento-card rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--accent-gold)" }}
                >
                  {group.codeId}
                </span>
                <Cpu className="h-4 w-4" style={{ color: "var(--text-muted)" }} aria-hidden="true" />
              </div>

              <h3
                className="mt-2 font-display text-lg font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {group.category}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border px-2.5 py-1 font-mono-tech text-xs"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-surface-elevated)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
