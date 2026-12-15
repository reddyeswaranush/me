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
        className="retro-card relative w-full max-w-lg p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="h-5 w-5 text-[var(--accent)]" />
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-black uppercase text-[var(--ink)]"
            >
              Resume Download (Phone-Redacted)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[var(--soft)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className="mt-4 rounded border-2 p-4"
          style={{
            borderColor: "var(--accent)",
            backgroundColor: "var(--paper)",
          }}
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
            <div className="text-sm">
              <p className="font-bold text-[var(--ink)]">Privacy-Protected Download</p>
              <p className="mt-1 text-xs text-[var(--soft)]">
                Personal phone numbers have been redacted with <code className="font-mono-tech">[PHONE_REDACTED]</code> for public distribution.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase"
            style={{ borderColor: "var(--border)", color: "var(--ink)" }}
          >
            Close
          </button>
          <a
            href={SITE_CONFIG.resumePdfPath}
            download="Reddy_Eswar_Anush_Resume_Redacted_PLACEHOLDER.pdf"
            className="inline-flex items-center gap-2 rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase text-[var(--accent-contrast)] hover:opacity-90"
            style={{
              backgroundColor: "var(--accent)",
              borderColor: "var(--accent)",
              boxShadow: "3px 3px 0px var(--ink)",
            }}
          >
            <Download className="h-4 w-4" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
