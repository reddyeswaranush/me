"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { MonogramBadge } from "./MonogramBadge";

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b py-16 sm:py-24" style={{ borderColor: "var(--border-subtle)" }}>
      {/* Subtle radial aura */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--accent-gold-soft) 0%, var(--accent-cyan-soft) 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Core identity & messaging */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-col gap-4">
              {/* Integrated Crest + Name Lockup */}
              <div className="flex items-center gap-3.5">
                <MonogramBadge size="lg" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-display text-lg font-semibold tracking-tight sm:text-xl"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {SITE_CONFIG.name}
                    </span>
                    <span
                      className="rounded-md px-2 py-0.5 font-mono-tech text-[11px]"
                      style={{
                        backgroundColor: "var(--bg-surface-elevated)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      ML • DE • SDE
                    </span>
                  </div>
                  <p
                    className="mt-0.5 font-mono-tech text-xs tracking-wide"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {SITE_CONFIG.college} • {SITE_CONFIG.degree} ({SITE_CONFIG.cgpa} CGPA)
                  </p>
                </div>
              </div>

              <div
                className="inline-flex w-fit items-center gap-2 rounded-xl border px-3 py-1.5 font-mono-tech text-xs sm:rounded-full sm:py-1"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--accent-gold-soft)",
                  color: "var(--accent-gold)",
                }}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--accent-emerald)" }}
                  aria-hidden="true"
                />
                <span>
                  {SITE_CONFIG.upcomingRole.title} @ {SITE_CONFIG.upcomingRole.company} •{" "}
                  {SITE_CONFIG.upcomingRole.startDate}
                </span>
              </div>
            </div>

            <h1
              className="font-display text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.1]"
              style={{ color: "var(--text-primary)" }}
            >
              {SITE_CONFIG.heroHeadline}
            </h1>

            <p
              className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {SITE_CONFIG.heroSummary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--accent-gold)",
                  color: "#08090c",
                }}
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--text-primary)",
                }}
              >
                <Download className="h-4 w-4" style={{ color: "var(--accent-gold)" }} aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social quick links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:underline"
                style={{ color: "var(--text-secondary)" }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:underline"
                style={{ color: "var(--text-secondary)" }}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_CONFIG.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:underline"
                style={{ color: "var(--text-secondary)" }}
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>LeetCode (750+)</span>
              </a>
              <a
                href={SITE_CONFIG.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:underline"
                style={{ color: "var(--text-secondary)" }}
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>Codeforces (1229)</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Engineering Telemetry Bento Card */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            aria-label="Engineering profile snapshot"
            className="bento-card relative rounded-2xl p-6 lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
              <span
                className="font-mono-tech text-xs uppercase tracking-widest"
                style={{ color: "var(--accent-gold)" }}
              >
                SYS.PROFILE // OVERVIEW
              </span>
              <span
                className="rounded-md px-2 py-0.5 font-mono-tech text-[11px]"
                style={{
                  backgroundColor: "var(--accent-cyan-soft)",
                  color: "var(--accent-cyan)",
                }}
              >
                CLASS OF 2027
              </span>
            </div>

            <div className="space-y-4">
              <div
                className="rounded-xl border p-3.5"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface-elevated)",
                }}
              >
                <p
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  01 • Problem Solving & Algorithms
                </p>
                <p
                  className="mt-1 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  750+ LeetCode (350+ day streak) • 300+ Codeforces (1229 Pupil)
                </p>
              </div>

              <div
                className="rounded-xl border p-3.5"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface-elevated)",
                }}
              >
                <p
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  02 • Practical AI, ML & Data Systems
                </p>
                <p
                  className="mt-1 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  100K+ profile FAISS retrieval • DengAI Top 15% • Hybrid PII Redaction
                </p>
              </div>

              <div
                className="rounded-xl border p-3.5"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-surface-elevated)",
                }}
              >
                <p
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  03 • Recognition & Growth Trajectory
                </p>
                <p
                  className="mt-1 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Amazon ML Summer School (Top 3.5%) • Scopus Wiley–Scrivener Chapter
                </p>
              </div>
            </div>

            <div
              className="mt-5 grid grid-cols-3 gap-2 border-t pt-4 text-center"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div>
                <p
                  className="font-display text-lg font-bold"
                  style={{ color: "var(--accent-gold)" }}
                >
                  8.82
                </p>
                <p
                  className="font-mono-tech text-[10px] uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  B.Tech CGPA
                </p>
              </div>
              <div>
                <p
                  className="font-display text-lg font-bold"
                  style={{ color: "var(--accent-cyan)" }}
                >
                  #29
                </p>
                <p
                  className="font-mono-tech text-[10px] uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  SWoC / 4,000+
                </p>
              </div>
              <div>
                <p
                  className="font-display text-lg font-bold"
                  style={{ color: "var(--accent-emerald)" }}
                >
                  Top 50
                </p>
                <p
                  className="font-mono-tech text-[10px] uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  Qualcomm / 800+
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
