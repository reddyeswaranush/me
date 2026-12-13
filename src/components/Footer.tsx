import React from "react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      className="border-t-2 py-8"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--paper-elevated)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-display text-sm font-black uppercase text-[var(--ink)]">
            {SITE_CONFIG.name} ({SITE_CONFIG.monogram})
          </p>
          <p className="font-mono-tech text-xs text-[var(--soft)]">
            NIT Agartala · Incoming DE Intern &amp; SDE Trainee @ Sigmoid Analytics
          </p>
        </div>

        <p className="font-mono-tech text-xs text-[var(--soft)]">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
