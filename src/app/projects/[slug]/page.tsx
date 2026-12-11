import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink, Layers } from "lucide-react";
import { PROJECTS, SITE_CONFIG } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} | ${SITE_CONFIG.name}`,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono-tech text-xs transition-colors hover:underline"
            style={{ color: "var(--accent-gold)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <header className="mt-6 border-b pb-8" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--accent-gold)" }}
              >
                {project.codeId}
              </span>
              <span className="font-mono-tech text-xs" style={{ color: "var(--text-muted)" }}>
                • {project.date} • {project.category}
              </span>
              <span
                className="rounded-md px-2.5 py-0.5 font-mono-tech text-[11px] font-medium"
                style={{
                  backgroundColor:
                    project.liveDemoStatus === "Live Demo"
                      ? "var(--accent-emerald-soft)"
                      : "var(--accent-cyan-soft)",
                  color:
                    project.liveDemoStatus === "Live Demo"
                      ? "var(--accent-emerald)"
                      : "var(--accent-cyan)",
                }}
              >
                {project.liveDemoStatus}
              </span>
            </div>

            <h1
              className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--text-primary)" }}
            >
              {project.title}
            </h1>

            <p
              className="mt-4 text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {project.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--accent-gold)",
                  color: "#08090c",
                }}
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>View Source Code</span>
              </a>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold"
                  style={{
                    borderColor: "var(--border-strong)",
                    color: "var(--accent-emerald)",
                  }}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              )}
            </div>
          </header>

          <div className="mt-8 space-y-6">
            <section className="bento-card rounded-2xl p-6">
              <h2
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--accent-gold)" }}
              >
                01 // Problem &amp; Why It Matters
              </h2>
              <p
                className="mt-3 text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {project.problem}
              </p>
            </section>

            <section className="bento-card rounded-2xl p-6">
              <h2
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--accent-cyan)" }}
              >
                02 // Engineering Solution
              </h2>
              <p
                className="mt-3 text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {project.solution}
              </p>
            </section>

            <section className="bento-card rounded-2xl p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" style={{ color: "var(--accent-gold)" }} aria-hidden="true" />
                <h2
                  className="font-mono-tech text-xs uppercase tracking-wider"
                  style={{ color: "var(--accent-gold)" }}
                >
                  03 // System Architecture Flow
                </h2>
              </div>

              <ol className="mt-4 space-y-2.5">
                {project.architectureSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-surface-elevated)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <span
                      className="font-mono-tech text-xs font-semibold"
                      style={{ color: "var(--accent-cyan)" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="bento-card rounded-2xl p-6">
              <h2
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--accent-emerald)" }}
              >
                04 // Verified Outcomes &amp; Stack
              </h2>

              <ul
                className="mt-3 space-y-2 text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-2">
                    <span style={{ color: "var(--accent-emerald)" }} aria-hidden="true">
                      ›
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border px-2.5 py-1 font-mono-tech text-xs"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
