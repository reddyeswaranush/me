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
            className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--ink)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>← Back to All Projects</span>
          </Link>

          <header className="mt-6 border-b-2 pb-8" style={{ borderColor: "var(--border)" }}>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                {project.codeId} · {project.date}
              </span>
              <span className="rounded border px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase" style={{ borderColor: "var(--border)", color: "var(--soft)" }}>
                {project.category}
              </span>
              <span
                className="rounded border px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase"
                style={{
                  borderColor: project.liveDemoStatus === "Live Demo" ? "var(--accent)" : "var(--border)",
                  backgroundColor: project.liveDemoStatus === "Live Demo" ? "var(--accent)" : "transparent",
                  color: project.liveDemoStatus === "Live Demo" ? "#ffffff" : "var(--soft)",
                }}
              >
                {project.liveDemoStatus}
              </span>
            </div>

            <h1
              className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-[var(--ink)] sm:text-5xl"
            >
              {project.title}
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-[var(--soft)] sm:text-lg">
              {project.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border-2 px-5 py-2.5 font-mono-tech text-xs font-bold uppercase transition-all hover:translate-y-[-2px]"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--paper)",
                  borderColor: "var(--ink)",
                  boxShadow: "3px 3px 0px var(--accent)",
                }}
              >
                <Code2 className="h-4 w-4" />
                <span>View Source Code ↗</span>
              </a>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border-2 px-5 py-2.5 font-mono-tech text-xs font-bold uppercase text-white transition-all hover:translate-y-[-2px]"
                  style={{
                    backgroundColor: "var(--accent)",
                    borderColor: "var(--accent)",
                    boxShadow: "3px 3px 0px var(--ink)",
                  }}
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Demo ↗</span>
                </a>
              )}
            </div>
          </header>

          <div className="mt-8 space-y-6">
            <section className="retro-card p-6">
              <h2 className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                01 // Problem &amp; Why It Matters
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink)]">
                {project.problem}
              </p>
            </section>

            <section className="retro-card p-6">
              <h2 className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                02 // Engineering Solution
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink)]">
                {project.solution}
              </p>
            </section>

            <section className="retro-card p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                  03 // System Architecture Flow
                </h2>
              </div>

              <ol className="mt-4 space-y-2">
                {project.architectureSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 rounded border px-4 py-3 font-mono-tech text-xs font-semibold"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--paper)",
                      color: "var(--ink)",
                    }}
                  >
                    <span className="font-black text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="retro-card p-6">
              <h2 className="font-mono-tech text-xs font-bold uppercase text-[var(--accent)]">
                04 // Verified Outcomes &amp; Stack
              </h2>

              <ul className="mt-3 space-y-2 text-sm text-[var(--ink)]">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-2">
                    <span className="font-bold text-[var(--accent)]">›</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border px-2.5 py-1 font-mono-tech text-xs font-bold"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--paper)",
                      color: "var(--ink)",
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
