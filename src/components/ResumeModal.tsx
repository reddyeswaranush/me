"use client";

import React, { useEffect } from "react";
import { Download, FileCheck2, ShieldAlert, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="bento-card relative w-full max-w-lg rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="h-5 w-5" style={{ color: "var(--accent-gold)" }} aria-hidden="true" />
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Resume Download (Phone-Redacted Placeholder)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Close resume dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="mt-4 rounded-xl border p-4"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--accent-gold-soft)",
          }}
        >
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0"
              style={{ color: "var(--accent-gold)" }}
              aria-hidden="true"
            />
            <div className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
              <p className="font-semibold">Privacy-First Placeholder Active</p>
              <p className="mt-1 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                Per privacy preferences, personal phone numbers are redacted from the public
                portfolio. This placeholder PDF mirrors your verified resume sections with{" "}
                <code className="font-mono-tech">[PHONE_REDACTED]</code> until you drop your final
                redacted PDF into{" "}
                <code className="font-mono-tech">public/resume/</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border px-4 py-2.5 text-sm font-medium"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            Close
          </button>
          <a
            href={SITE_CONFIG.resumePdfPath}
            download="Reddy_Eswar_Anush_Resume_Redacted_PLACEHOLDER.pdf"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            style={{
              backgroundColor: "var(--accent-gold)",
              color: "#08090c",
            }}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Placeholder PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
