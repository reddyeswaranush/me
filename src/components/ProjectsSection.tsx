"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Layers, Boxes } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS, ProjectCategory } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & NLP",
  "ML & Vision",
  "Systems & Data",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const sectionRef = useRef<HTMLElement>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1400 }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              02 // CODE &amp; ARCHITECTURES
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl">
              Projects
            </h2>
            <p className="mt-2 text-base text-[var(--soft)]">
              Engineered from first principles: problem motivation, system architecture, and verified metrics.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--paper-elevated)] p-1.5 font-mono-tech text-[10px] text-[var(--soft)]">
              <Boxes className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>3D CASCADE SHUFFLE // PERSPECTIVE EXPANSION</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className="rounded border-2 px-3 py-1 font-mono-tech text-xs font-bold uppercase transition-all"
                  style={{
                    borderColor: active ? "var(--accent)" : "var(--border)",
                    backgroundColor: active ? "var(--accent)" : "var(--paper-elevated)",
                    color: active ? "#ffffff" : "var(--ink)",
                    boxShadow: active ? "3px 3px 0px var(--ink)" : undefined,
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D 2-Column Responsive Grid matching Reference Screenshots */}
        <div
          className="grid gap-6 sm:grid-cols-2"
          style={{ transformStyle: "preserve-3d" }}
        >
          {filtered.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{
                opacity: 0,
                y: 80,
                z: -120,
                rotateX: 22,
                rotateY: idx % 2 === 0 ? -6 : 6,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                z: 0,
                rotateX: 0,
                rotateY: 0,
              }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 16,
                mass: 0.8,
                delay: (idx % 2) * 0.12,
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="h-full"
            >
              <TiltCard className="flex h-full flex-col justify-between p-6 sm:p-7" maxTilt={10}>
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--border)" }}>
                    <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                      {project.codeId} · {project.date}
                    </span>
                    <span
                      className="rounded border px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase"
                      style={{
                        borderColor: project.liveDemoStatus === "Live Demo" ? "var(--accent)" : "var(--border)",
                        backgroundColor: project.liveDemoStatus === "Live Demo" ? "var(--accent)" : "transparent",
                        color: project.liveDemoStatus === "Live Demo" ? "#ffffff" : "var(--soft)",
                      }}
                    >
                      {project.liveDemoStatus}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 font-display text-xl font-black uppercase leading-tight tracking-tight text-[var(--ink)] sm:text-2xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[var(--accent)] hover:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  {/* Tagline */}
                  <p className="mt-2.5 text-xs font-medium leading-relaxed text-[var(--soft)] sm:text-sm">
                    {project.tagline}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border px-2 py-0.5 font-mono-tech text-[10px] font-semibold"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--paper)",
                          color: "var(--ink)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Links */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded border-2 px-3 py-1 font-mono-tech text-xs font-bold uppercase transition-all hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white"
                    style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs font-bold uppercase text-[var(--soft)] hover:text-[var(--accent)]"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Source</span>
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs font-bold uppercase text-[var(--accent)] hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Live App</span>
                    </a>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
