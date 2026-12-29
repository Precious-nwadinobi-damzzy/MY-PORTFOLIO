import H1Prop from "../LandingPageUI/props/h1Prop";
import ResumeCompetenceComp from "../Components/resumeCompetenceComp";
import ResumeToolsComp from "../Components/resumeToolsComp";
import ResumeCertificateComp from "../Components/resumeCertificateComp";
import NavRoutes from "../LandingPageUI/props/navRoutes";

export default function Resume() {
  return (
    <section id="resume" className="portfolio-section scroll-mt-12 min-w-0">
      <NavRoutes pass="Resume" />
      <H1Prop pass="Education and practical experience" />

      <div className="mx-auto grid min-w-0 max-w-6xl grid-cols-1 items-start gap-3 xl:grid-cols-3">
        <div className="min-w-70 self-start xl:col-span-2">
          <ResumeCompetenceComp />
        </div>
        <div className="min-w-0 self-start">
          <ResumeToolsComp />
        </div>
        <div className="min-w-0 self-start xl:col-span-3">
          <ResumeCertificateComp />
        </div>
      </div>
    </section>
  );
}
