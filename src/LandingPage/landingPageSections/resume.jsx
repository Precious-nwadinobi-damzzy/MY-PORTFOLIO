import React from "react";
import H1Prop from "../LandingPageUI/props/h1Prop";
import ResumeCompetenceComp from "../Components/resumeCompetenceComp";
import ResumeToolsComp from "../Components/resumeToolsComp";
import ResumeCertificateComp from "../Components/resumeCertificateComp";
import NavRoutes from "../LandingPageUI/props/navRoutes";

export default function Resume() {
  return (
    <section id="resume" className="scroll-mt-10 min-w-0 bg-slate-50 py-2 dark:bg-slate-900">
      <NavRoutes pass="Resume" className="ml-3" />
      <H1Prop pass="Education and practical experience" />

      <div className="grid min-w-0 grid-cols-1 gap-4 px-2 sm:px-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
        <ResumeCompetenceComp />
        <div className="min-w-0 grid md:grid-cols-2 xl:grid-cols-1">
          <ResumeToolsComp />
          <ResumeCertificateComp />
        </div>
      </div>
    </section>
  );
}
