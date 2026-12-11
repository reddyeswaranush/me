import React from "react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      className="border-t py-8"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-surface)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-display text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            {SITE_CONFIG.name} ({SITE_CONFIG.monogram})
          </p>
          <p className="mt-0.5 font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
            ML, Data Engineering &amp; Software Engineer • {SITE_CONFIG.college}
          </p>
        </div>

        <p className="font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
          Built with Next.js, TypeScript &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
