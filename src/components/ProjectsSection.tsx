"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink, Layers } from "lucide-react";
import { PROJECTS, ProjectCategory } from "@/data/portfolio";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & NLP",
  "ML & Vision",
  "Systems & Data",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-gold)" }}
            >
              02 // SELECTED ENGINEERING WORK
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Practical AI, ML & Data Systems
            </h2>
            <p className="mt-3 text-base" style={{ color: "var(--text-secondary)" }}>
              Every project starts with why the problem matters, followed by system architecture and
              verifiable outcomes.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className="rounded-lg border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors"
                  style={{
                    borderColor: active ? "var(--border-strong)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--accent-gold-soft)" : "var(--bg-surface)",
                    color: active ? "var(--accent-gold)" : "var(--text-secondary)",
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const spanWide =
              selectedCategory === "All" && idx === 0 ? "md:col-span-2" : "";

            return (
              <article
                key={project.slug}
                className={`bento-card flex flex-col justify-between rounded-2xl p-6 ${spanWide}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono-tech text-xs uppercase tracking-wider"
                        style={{ color: "var(--accent-gold)" }}
                      >
                        {project.codeId}
                      </span>
                      <span
                        className="font-mono-tech text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        • {project.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-md px-2.5 py-0.5 font-mono-tech text-[11px]"
                        style={{
                          backgroundColor: "var(--bg-surface-elevated)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {project.category}
                      </span>
                      <span
                        className="rounded-md px-2.5 py-0.5 font-mono-tech text-[11px] font-medium"
                        style={{
                          backgroundColor:
                            project.liveDemoStatus === "Live Demo"
                              ? "var(--accent-emerald-soft)"
                              : "var(--accent-cyan-soft)",
                          color:
                            project.liveDemoStatus === "Live Demo"
                              ? "var(--accent-emerald)"
                              : "var(--accent-cyan)",
                        }}
                      >
                        {project.liveDemoStatus}
                      </span>
                    </div>
                  </div>

                  <h3
                    className="mt-3 font-display text-xl font-bold tracking-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.tagline}
                  </p>

                  {/* Why it matters + Outcome summary */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div
                      className="rounded-xl border p-3.5"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface-elevated)",
                      }}
                    >
                      <p
                        className="font-mono-tech text-[10px] uppercase tracking-wider"
                        style={{ color: "var(--accent-gold)" }}
                      >
                        Why It Matters
                      </p>
                      <p
                        className="mt-1.5 text-xs leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.problem}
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
                        className="font-mono-tech text-[10px] uppercase tracking-wider"
                        style={{ color: "var(--accent-emerald)" }}
                      >
                        Verified Outcome
                      </p>
                      <ul
                        className="mt-1.5 space-y-1 text-xs leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.outcomes.slice(0, 2).map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Tech stack + Action links */}
                <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border px-2 py-0.5 font-mono-tech text-[11px]"
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:underline"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Architecture & Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:underline"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:underline"
                        style={{ color: "var(--accent-emerald)" }}
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
