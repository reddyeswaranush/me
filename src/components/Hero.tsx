"use client";

import React, { useEffect, useRef } from "react";
import { ArrowDownRight, Download, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const heroY = useTransform(scrollYProgress, [0, 0.8], [0, 60]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h1 = h1Ref.current;
    const stack = stackRef.current;

    // Helper for 3D extrusion text shadow in Electric Cobalt Blue
    const updateExtrusion = (dx: number, dy: number) => {
      if (!h1) return;
      const steps = 14;
      const shadows: string[] = [];
      for (let i = 1; i <= steps; i++) {
        const x = (dx * i * 0.95).toFixed(1);
        const y = (dy * i * 0.95).toFixed(1);
        shadows.push(`${x}px ${y}px 0px var(--accent)`);
      }
      h1.style.textShadow = shadows.join(", ");
    };

    updateExtrusion(0.85, 0.85);

    if (reduceMotion) return;

    let rafId: number;
    const handlePointerMove = (e: MouseEvent) => {
      const mx = e.clientX / window.innerWidth - 0.5;
      const my = e.clientY / window.innerHeight - 0.5;

      if (stack) {
        stack.style.setProperty("--rx", `${mx * 24}deg`);
        stack.style.setProperty("--ry", `${-my * 14}deg`);
      }
      updateExtrusion(0.85 - mx * 1.3, 0.85 - my * 1.3);
    };

    const handleScroll = () => {
      if (!stack) return;
      const scrollProgress = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);
      const spread = Math.min(scrollProgress * 280, 80);
      stack.style.setProperty("--sp", `${spread}`);
    };

    // Ambient 3D rotation
    const start = performance.now();
    const tick = (now: number) => {
      if (stack) {
        const spin = Math.sin((now - start) / 2600) * 14;
        stack.style.setProperty("--spin", `${spin}deg`);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const layers = [
    { title: "00 / Data Ingestion", dots: [[20, 25], [70, 30], [45, 65]] },
    { title: "01 / Vector Embeddings", dots: [[30, 40], [60, 20], [80, 60], [25, 75]] },
    { title: "02 / 11-Signal Hybrid Ranking", dots: [[15, 30], [50, 45], [75, 70], [40, 80], [85, 25]] },
    { title: "03 / Deployed Inference", dots: [[35, 35], [65, 55], [50, 80]] },
  ];

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: heroOpacity, y: heroY, borderColor: "var(--border)" }}
      className="relative overflow-hidden border-b-2 py-12 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Bold Editorial Typography + Bio */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <div
              className="inline-flex items-center gap-2 rounded border-2 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--paper-elevated)",
                color: "var(--ink)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
                aria-hidden="true"
              />
              <span>
                {SITE_CONFIG.upcomingRole.title} @ {SITE_CONFIG.upcomingRole.company} · {SITE_CONFIG.upcomingRole.startDate}
              </span>
            </div>

            {/* Huge 3D Extruded Heading */}
            <h1
              ref={h1Ref}
              className="mt-6 font-display text-5xl font-black uppercase tracking-tight text-[var(--ink)] transition-all sm:text-7xl lg:text-8xl"
              style={{ lineHeight: 0.92 }}
            >
              <span className="block">Reddy</span>
              <span className="block">Eswar Anush</span>
            </h1>

            {/* Editorial Lede with Bold Highlights */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink)] sm:text-xl">
              Computer Science undergraduate at <strong className="font-semibold underline decoration-[var(--accent)] decoration-2 underline-offset-4">{SITE_CONFIG.college}</strong> and competitive programmer, engineering reliable{" "}
              <span className="font-bold text-[var(--accent)]">practical AI/ML systems</span>,{" "}
              <span className="font-bold text-[var(--accent)]">data pipelines</span>, and high-performance software.
            </p>

            {/* Facts Table with crisp horizontal rules matching reference */}
            <div className="mt-8 max-w-xl border-y-2 font-mono-tech text-xs sm:text-sm" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between py-2.5">
                <span className="font-bold uppercase text-[var(--ink)]">NIT Agartala</span>
                <span className="text-[var(--soft)]">{SITE_CONFIG.degree} (CGPA {SITE_CONFIG.cgpa})</span>
              </div>
              <div className="flex items-center justify-between border-t py-2.5" style={{ borderColor: "var(--border)" }}>
                <span className="font-bold uppercase text-[var(--ink)]">Experience</span>
                <span className="text-[var(--soft)]">Sigmoid Analytics · FluentGrid · SWoC (#29)</span>
              </div>
              <div className="flex items-center justify-between border-t py-2.5" style={{ borderColor: "var(--border)" }}>
                <span className="font-bold uppercase text-[var(--ink)]">Competitive Coding</span>
                <span className="text-[var(--soft)]">LeetCode 750+ (350+ streak) · Codeforces 1229</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded border-2 px-5 py-3 text-sm font-bold uppercase tracking-wider transition-all hover:translate-y-[-2px]"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--paper)",
                  borderColor: "var(--ink)",
                  boxShadow: "var(--card-shadow)",
                }}
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded border-2 px-5 py-3 text-sm font-bold uppercase tracking-wider transition-all hover:translate-y-[-2px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--paper-elevated)",
                  color: "var(--ink)",
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded border-2 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-all hover:translate-y-[-2px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "transparent",
                  color: "var(--ink)",
                }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>

            {/* Quick Profile Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 font-mono-tech text-xs">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold hover:text-[var(--accent)] hover:underline"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold hover:text-[var(--accent)] hover:underline"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_CONFIG.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold hover:text-[var(--accent)] hover:underline"
              >
                <Terminal className="h-4 w-4" />
                <span>LeetCode (750+)</span>
              </a>
              <a
                href={SITE_CONFIG.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold hover:text-[var(--accent)] hover:underline"
              >
                <Terminal className="h-4 w-4" />
                <span>Codeforces (1229)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Neural & Data Architecture Stack */}
          <div className="lg:col-span-5">
            <div className="scene-3d flex items-center justify-center">
              <div ref={stackRef} className="stack-3d">
                {layers.map((layer, i) => (
                  <div
                    key={layer.title}
                    className="sheet-layer"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    {layer.dots.map(([left, top], dotIdx) => (
                      <span
                        key={dotIdx}
                        className="sheet-dot"
                        style={{
                          left: `${left}%`,
                          top: `${top}%`,
                          animationDelay: `${i * 0.45 + dotIdx * 0.15}s`,
                        }}
                      />
                    ))}
                    <span className="sheet-label">{layer.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-center font-mono-tech text-xs tracking-wider text-[var(--soft)]">
              [INTERACTIVE 3D DATA &amp; NEURAL ARCHITECTURE · TILT &amp; SCROLL TO EXPLORE]
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
