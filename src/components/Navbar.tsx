"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#proof", label: "Coding" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded focus-visible:border-2 focus-visible:border-black focus-visible:bg-[var(--accent)] focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-bold focus-visible:text-[var(--accent-contrast)]"
      >
        Skip to main content
      </a>

      <header
        className="sticky top-0 z-40 border-b-2 backdrop-blur-md"
        style={{
          backgroundColor: "var(--paper)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-decoration-none transition-opacity hover:opacity-90"
            aria-label="Reddy Eswar Anush — Home"
          >
            <span
              className="rounded border-2 px-2 py-0.5 font-display text-sm font-black tracking-wider"
              style={{
                backgroundColor: "var(--paper-elevated)",
                borderColor: "var(--border)",
                color: "var(--accent)",
              }}
            >
              REA
            </span>
            <span
              className="font-display text-base font-black tracking-tight"
              style={{ color: "var(--ink)" }}
            >
              REDDY ESWAR ANUSH
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-bold uppercase tracking-wider transition-colors hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:decoration-2 hover:underline-offset-4"
                style={{ color: "var(--ink)" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded border-2 transition-all hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_var(--accent)]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--paper-elevated)",
                color: "var(--ink)",
              }}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded border-2 md:hidden"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--paper-elevated)",
                color: "var(--ink)",
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="border-t-2 px-4 py-3 md:hidden"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--paper-elevated)",
            }}
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-3 py-2 text-sm font-bold uppercase tracking-wider transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
                  style={{ color: "var(--ink)" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
