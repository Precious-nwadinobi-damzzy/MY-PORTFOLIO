import { TbCertificate } from "react-icons/tb";
import { LiaCertificateSolid } from "react-icons/lia";

export default function ResumeCertificateComp() {
  const certs = [
    {
      icon: <TbCertificate />,
      type: "Certificate of Completion",
      institution: [
        "TechRise - 2026",
        "TechCrush - 2026",
        "Connak Foundation - 2023",
      ],
    },
    {
      icon: <LiaCertificateSolid />,
      type: "Certificate of Achievement",
      institution: ["Jobberman - 2026"],
    },
  ];

  return (
    <section className="min-w-0 py-2 sm:px-0">
      <h3 className="rounded-t-2xl border border-[var(--border)] bg-[var(--secondary)] px-4 py-3 text-sm font-semibold text-[var(--heading)] sm:text-base">
        CERTIFICATIONS AND ACHIEVEMENTS
      </h3>
      <div className="surface-card surface-card-joined divide-y divide-[var(--border)]">
        {certs.map((cert) => (
          <article
            key={cert.type}
            className="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-start sm:p-5"
          >
            <div className="flex flex-col sm:flex sm:flex-row min-w-0 items-center gap-3 sm:w-3/4">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--subtle-purple)] text-2xl text-[var(--primary)]"
                aria-hidden="true"
              >
                {cert.icon}
              </span>
              <h4 className="min-w-0 text-sm font-semibold leading-5 text-[var(--foreground)] sm:text-base">
                {cert.type}
              </h4>
            </div>
            <ul className="min-w-0 space-y-1 text-sm leading-5 text-[var(--body-text)] text-center sm:text-left ">
              {cert.institution.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
