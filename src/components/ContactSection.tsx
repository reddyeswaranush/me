"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail, Send, Terminal } from "lucide-react";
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
      // Keep revealed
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
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="contact-stage">
          <div className="contact-marquee" aria-hidden="true">
            <span>LET&apos;S BUILD SOMETHING IMPACTFUL&nbsp; · &nbsp;LET&apos;S BUILD SOMETHING IMPACTFUL&nbsp; · &nbsp;</span>
          </div>
          <div className="grid gap-8 lg:grid-cols-12">
          {/* Section Heading Tag */}
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              06 // CONNECT
            </span>
            <h2 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl">
              Contact
            </h2>
          </div>

          <div className="lg:col-span-9">
            {/* Big Contact Banner */}
            <motion.div className="retro-card contact-float p-6 sm:p-10" initial={{ opacity: 0, y: 40, rotateX: 12 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} style={{ transformStyle: "preserve-3d" }}>
              <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                Direct Inquiries &amp; Opportunities
              </span>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group flex flex-wrap items-baseline gap-3 text-left font-display text-2xl font-black uppercase tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-4xl lg:text-5xl"
                >
                  <span className="border-b-4 border-current">
                    {emailRevealed ? getAssembledEmail() : "CLICK TO REVEAL & COPY EMAIL"}
                  </span>
                  <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)] underline group-hover:no-underline">
                    {copied ? "✓ Copied to clipboard!" : emailRevealed ? "(Click again to copy)" : "(Spam-Protected)"}
                  </span>
                </button>
              </div>

              {emailRevealed && (
                <div className="mt-4 flex items-center gap-3">
                  <a
                    href={`mailto:${getAssembledEmail()}`}
                    className="inline-flex items-center gap-2 rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase transition-all hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-contrast)]"
                    style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Mail Client ↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase transition-all hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-contrast)]"
                    style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              )}

              {/* Social Quick Buttons */}
              <div className="mt-8 flex flex-wrap gap-2 pt-6 border-t-2" style={{ borderColor: "var(--border)" }}>
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase transition-all hover:translate-y-[-2px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-contrast)]"
                  style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub ↗</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase transition-all hover:translate-y-[-2px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-contrast)]"
                  style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn ↗</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase transition-all hover:translate-y-[-2px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-contrast)]"
                  style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                >
                  <Terminal className="h-4 w-4" />
                  <span>LeetCode ↗</span>
                </a>
                <a
                  href={SITE_CONFIG.socials.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border-2 px-4 py-2 font-mono-tech text-xs font-bold uppercase transition-all hover:translate-y-[-2px] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-contrast)]"
                  style={{ borderColor: "var(--border)", color: "var(--ink)" }}
                >
                  <Terminal className="h-4 w-4" />
                  <span>Codeforces ↗</span>
                </a>
              </div>
            </motion.div>

            {/* Direct Message Form */}
            <motion.div className="retro-card mt-8 p-6 sm:p-8" initial={{ opacity: 0, y: 45, z: -40 }} whileInView={{ opacity: 1, y: 0, z: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} style={{ transformStyle: "preserve-3d" }}>
              <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                Or Send a Direct Note
              </span>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-xs font-bold uppercase text-[var(--ink)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="mt-1 w-full rounded border-2 px-3 py-2 text-sm font-medium"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--paper)",
                        color: "var(--ink)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-xs font-bold uppercase text-[var(--ink)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1 w-full rounded border-2 px-3 py-2 text-sm font-medium"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--paper)",
                        color: "var(--ink)",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tech text-xs font-bold uppercase text-[var(--ink)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your team, idea, or project..."
                    className="mt-1 w-full rounded border-2 px-3 py-2 text-sm font-medium"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--paper)",
                      color: "var(--ink)",
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded border-2 px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-[var(--accent-contrast)] transition-all hover:translate-y-[-2px] disabled:opacity-50"
                    style={{
                      backgroundColor: "var(--accent)",
                      borderColor: "var(--accent)",
                      boxShadow: "3px 3px 0px var(--ink)",
                    }}
                  >
                    <Send className="h-4 w-4" />
                    <span>{status === "submitting" ? "Sending..." : "Submit Message"}</span>
                  </button>

                  {status === "success" && (
                    <p className="font-mono-tech text-xs font-bold text-emerald-500">
                      Message sent successfully!
                    </p>
                  )}
                  {status === "unconfigured" && (
                    <p className="font-mono-tech text-xs text-[var(--accent)]">
                      Formspree endpoint unconfigured. Please use the direct email link above!
                    </p>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
