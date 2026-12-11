"use client";

import React, { useState } from "react";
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
