"use client";

import React from "react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionProgress } from "./SectionProgress";

export function SkillsMatrix() {

  return (
    <section
      id="skills"
      className="border-b-2 py-16 sm:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Continuous Section Scroll Progress */}
        <SectionProgress label="Technical Tooling & Frameworks" code="SEC // 05" />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Section Heading Tag */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              05 // TECHNICAL ARSENAL
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl">
              Skills
            </h2>
            <p className="mt-2 text-sm text-[var(--soft)]">
              Tools, frameworks, and core engineering fundamentals.
            </p>
          </div>

          {/* Definition List & Badges */}
          <div className="lg:col-span-9">
            <div className="space-y-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.codeId}
                  className="grid gap-2 border-t-2 pt-4 first:border-t-0 sm:grid-cols-12"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                      {group.codeId}
                    </span>
                    <h3 className="font-display text-base font-black uppercase tracking-tight text-[var(--ink)]">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:col-span-8">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border-2 px-3 py-1 font-mono-tech text-xs font-bold transition-all hover:translate-y-[-2px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white hover:shadow-[3px_3px_0px_var(--ink)]"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--paper-elevated)",
                          color: "var(--ink)",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
