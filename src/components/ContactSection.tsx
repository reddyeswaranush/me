"use client";

import React, { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, Send, ShieldCheck, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "unconfigured" | "error">(
    "idle"
  );
  const [emailRevealed, setEmailRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const isPlaceholderEndpoint =
    !SITE_CONFIG.formspreeEndpoint ||
    SITE_CONFIG.formspreeEndpoint.includes("FORMSPREE_ENDPOINT_PLACEHOLDER");

  const getAssembledEmail = () =>
    `${SITE_CONFIG.contactEmailParts.local}@${SITE_CONFIG.contactEmailParts.domain}`;

  const handleCopyEmail = async () => {
    const assembled = getAssembledEmail();
    setEmailRevealed(true);
    try {
      await navigator.clipboard.writeText(assembled);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be restricted in some environments; revealed address remains visible
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPlaceholderEndpoint) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Info & protected contact links */}
          <div className="lg:col-span-5">
            <p
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-gold)" }}
            >
              06 // CONNECT
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Let&apos;s Build Something Impactful
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Open to discussions around AI/ML engineering, data systems, open-source collaboration,
              and technical conversations.
            </p>

            {/* Spam-protected email action */}
            <div className="bento-card mt-6 rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4"
                  style={{ color: "var(--accent-emerald)" }}
                  aria-hidden="true"
                />
                <span
                  className="font-mono-tech text-xs uppercase tracking-wider"
                  style={{ color: "var(--accent-emerald)" }}
                >
                  Spam-Protected Direct Contact
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Raw email and phone numbers are withheld from static HTML to prevent scraping.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--accent-gold-soft)",
                    color: "var(--accent-gold)",
                  }}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>
                    {copied
                      ? "Copied to Clipboard"
                      : emailRevealed
                        ? "Copy Email"
                        : "Reveal & Copy Email"}
                  </span>
                </button>

                {emailRevealed && (
                  <>
                    <code
                      className="rounded-lg border px-2.5 py-1.5 font-mono-tech text-xs"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface-elevated)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {getAssembledEmail()}
                    </code>
                    <a
                      href={`mailto:${getAssembledEmail()}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Mail App</span>
                    </a>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                <Github className="h-4 w-4" style={{ color: "var(--accent-gold)" }} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                <Linkedin className="h-4 w-4" style={{ color: "var(--accent-cyan)" }} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_CONFIG.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                <Terminal className="h-4 w-4" style={{ color: "var(--accent-gold)" }} aria-hidden="true" />
                <span>LeetCode</span>
              </a>
              <a
                href={SITE_CONFIG.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                <Terminal className="h-4 w-4" style={{ color: "var(--accent-emerald)" }} aria-hidden="true" />
                <span>Codeforces</span>
              </a>
            </div>
          </div>

          {/* Right: Formspree Contact Form */}
          <div className="bento-card rounded-2xl p-6 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
              <span
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--accent-gold)" }}
              >
                MSG // SECURE CONTACT FORM
              </span>
              <span
                className="font-mono-tech text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                Direct inquiry
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-xs uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface-elevated)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-xs uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface-elevated)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-xs uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, opportunity, or question..."
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface-elevated)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  style={{
                    backgroundColor: "var(--accent-gold)",
                    color: "#08090c",
                  }}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                </button>

                {status === "success" && (
                  <p className="text-xs font-medium" style={{ color: "var(--accent-emerald)" }}>
                    Message sent successfully. Thank you for reaching out!
                  </p>
                )}

                {status === "unconfigured" && (
                  <p className="text-xs leading-relaxed" style={{ color: "var(--accent-gold)" }}>
                    Formspree endpoint not yet set. Add{" "}
                    <code className="font-mono-tech">NEXT_PUBLIC_FORMSPREE_ENDPOINT</code> in{" "}
                    <code className="font-mono-tech">.env.local</code> (or use Reveal &amp; Copy
                    Email).
                  </p>
                )}

                {status === "error" && (
                  <p className="text-xs font-medium text-red-400">
                    Unable to send right now. Please try the direct email option on the left.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
