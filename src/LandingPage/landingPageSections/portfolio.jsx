import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import H1Prop from "../LandingPageUI/props/h1Prop";
import NavRoutes from "../LandingPageUI/props/navRoutes";

export default function Portfolio({ portfolio }) {
  return (
    <section id="portfolio" className="portfolio-section scroll-mt-10">
      <NavRoutes pass="Portfolio" />
      <H1Prop pass="Check out my featured projects" />
      <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-6 text-[var(--body-text)] sm:text-base">
        A selection of projects that show how I turn ideas into usable web
        experiences.
      </p>

      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
        {portfolio.map((project, idx) => (
          <article
            key={project.id ?? idx}
            className="surface-card grid min-w-0 overflow-hidden md:grid-cols-2"
          >
            <div
              className={`min-w-0 bg-[var(--secondary)] ${idx % 2 ? "md:order-2" : ""}`}
            >
              <div className="md:h-full h-80  w-full overflow-hidden bg-[var(--secondary)]">
                <img
                  src={project.poster}
                  alt={`${project.label} project preview`}
                  loading="lazy"
                  className=" inset-0 size-full object-center "
                />
              </div>
            </div>
            <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7 lg:p-9">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
                Selected project · {String(idx + 1).padStart(2, "0")}
              </p>
              <h2 className="text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-2xl">
                {project.label}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--body-text)] sm:text-base">
                {project.info}
              </p>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  My contribution
                </h3>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-[var(--body-text)] marker:text-[var(--primary)]">
                  {project.contributions.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div
                className="mt-5 flex flex-wrap gap-2"
                aria-label="Technologies used"
              >
                {project.technologies.map((technology, techIdx) => (
                  <span
                    key={techIdx}
                    className="rounded-full border border-[var(--border)] bg-[var(--subtle-purple)] px-3 py-1 text-xs font-medium text-[var(--primary)]"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="brand-button sm:text-sm text-[11px]"
                  >
                    <ExternalLink aria-hidden="true" size={18} /> View Live
                  </a>
                )}
                {project.sourceCode && (
                  <a
                    href={project.sourceCode}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="brand-button sm:text-sm text-[11px]"
                  >
                    <FaGithub aria-hidden="true" /> View Source
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
