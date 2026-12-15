"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { AboutBento } from "./AboutBento";
import { ProjectsSection } from "./ProjectsSection";
import { ExperienceSection } from "./ExperienceSection";
import { ProofBento } from "./ProofBento";
import { SkillsMatrix } from "./SkillsMatrix";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { ResumeModal } from "./ResumeModal";

export function PortfolioClient() {
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(".retro-card");
      if (!card) return;

      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      const tiltX = -y * 9;
      const tiltY = x * 9;
      const angle = Math.hypot(tiltX, tiltY);
      const axisX = angle ? tiltX / angle : 1;
      const axisY = angle ? tiltY / angle : 0;
      card.style.rotate = `${axisX} ${axisY} 0 ${angle}deg`;
    };
    const resetTilt = (event: PointerEvent) => {
      const targetCard = (event.target as HTMLElement).closest<HTMLElement>(".retro-card");
      const relatedCard = (event.relatedTarget as HTMLElement | null)?.closest<HTMLElement>(".retro-card");
      if (targetCard && targetCard === relatedCard) return;
      const card = targetCard;
      card?.style.setProperty("rotate", "none");
    };

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerout", resetTilt);
    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", resetTilt);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <AboutBento />
        <ProjectsSection />
        <ExperienceSection />
        <ProofBento />
        <SkillsMatrix />
        <ContactSection />
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
