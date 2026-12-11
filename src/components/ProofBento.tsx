"use client";

import React from "react";
import { ArrowUpRight, Award, Github } from "lucide-react";
import { ACHIEVEMENTS, SITE_CONFIG } from "@/data/portfolio";

export function ProofBento() {
  return (
    <section
      id="proof"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-gold)" }}
            >
              04 // VERIFIED BENCHMARKS & COMPETITIVE PROGRAMMING
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Measurable Rigor & Recognition
            </h2>
            <p className="mt-3 text-base" style={{ color: "var(--text-secondary)" }}>
              Algorithmic consistency, national ML selections, hackathon rankings, and peer-reviewed
              research.
            </p>
          </div>

          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl border px-4 py-2.5 font-mono-tech text-xs font-medium transition-colors"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            <Github className="h-4 w-4" style={{ color: "var(--accent-gold)" }} aria-hidden="true" />
            <span>32 Public Repositories on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item) => {
            const accentColor =
              item.accent === "gold"
                ? "var(--accent-gold)"
                : item.accent === "cyan"
                  ? "var(--accent-cyan)"
                  : "var(--accent-emerald)";

            return (
              <article
                key={item.id}
                className="bento-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-[11px] uppercase tracking-wider"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.codeId}
                    </span>
                    <Award className="h-4 w-4" style={{ color: accentColor }} aria-hidden="true" />
                  </div>

                  <p
                    className="mt-4 font-display text-3xl font-bold tracking-tight"
                    style={{ color: accentColor }}
                  >
                    {item.metric}
                  </p>
                  <h3
                    className="mt-1 font-display text-base font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-0.5 font-mono-tech text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.subtitle}
                  </p>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.detail}
                  </p>
                </div>

                {item.url && (
                  <div className="mt-4 border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs font-medium hover:underline"
                      style={{ color: accentColor }}
                    >
                      <span>Verify Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
