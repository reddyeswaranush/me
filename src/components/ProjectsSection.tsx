"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink, Layers } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 15%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
  });

  const containerZ = useTransform(smoothProgress, [0, 0.4], [-60, 0]);
  const containerOpacity = useTransform(smoothProgress, [0, 0.3], [0, 1]);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)", perspective: 1200 }}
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

        {/* 3D Container for Projects */}
        <motion.div
          style={{ z: containerZ, opacity: containerOpacity, transformStyle: "preserve-3d" }}
          className="space-y-6"
        >
          {filtered.map((project) => (
            <TiltCard
              key={project.slug}
              className="p-6 sm:p-8"
              maxTilt={8}
            >
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Left: Code, Category, Heading */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                      {project.codeId} · {project.date}
                    </span>
                    <span className="rounded border px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase" style={{ borderColor: "var(--border)", color: "var(--soft)" }}>
                      {project.category}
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

                  <h3 className="mt-3 font-display text-2xl font-black uppercase leading-tight tracking-tight text-[var(--ink)] sm:text-3xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[var(--accent)] hover:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--soft)]">
                    {project.tagline}
                  </p>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded border-2 px-3.5 py-1.5 font-mono-tech text-xs font-bold uppercase transition-all hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white"
                      style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border-2 px-3.5 py-1.5 font-mono-tech text-xs font-bold uppercase transition-all hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white"
                      style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>GitHub ↗</span>
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded border-2 px-3.5 py-1.5 font-mono-tech text-xs font-bold uppercase text-white transition-all hover:opacity-90"
                        style={{ backgroundColor: "var(--accent)", borderColor: "var(--accent)" }}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo ↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right: Technical Breakdown & Outcomes */}
                <div className="flex flex-col justify-between border-t pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" style={{ borderColor: "var(--border)" }}>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                        Problem &amp; Motivation
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--soft)]">
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-mono-tech text-xs font-bold uppercase text-[var(--ink)]">
                        Verified Outcome
                      </h4>
                      <ul className="mt-1 space-y-1 text-sm text-[var(--soft)]">
                        {project.outcomes.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="font-bold text-[var(--accent)]">›</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tech stack tags */}
                  <div className="mt-6 flex flex-wrap gap-1.5 pt-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border px-2 py-0.5 font-mono-tech text-[11px] font-bold"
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
              </div>
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
