import React from "react";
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
    <section className="md:mt-2 xl:mt-2 min-w-0 text-purple-50 sm:px-4">
      <h4 className="font-semibold text-purple-200 px-2 bg-purple-500 rounded-t-2xl border-t dark:border-t-white/15 text-[11px] sm:text-lg">
        CERTIFICATIONS AND ACHIEVEMENTS
      </h4>

      <div className=" text-[14px] divide-y">
        {certs.map((e, idx) => (
          <div
            key={idx}
            className={` border  flex min-w-0 flex-col gap-3 bg-purple-300  p-2 sm:flex-row sm:items-center backdrop-blur-md border-purple-500/30 overflow-hidden shadow-lg shadow-black/5 hover:border-purple-500/80 dark:hover:border-purple-900 dark:border-white/15 dark:bg-purple-950 transition ${idx === 1 ? "rounded-b-2xl" : ""}`}
          >
            <div className={`flex min-w-0 gap-2 sm:w-1/2 items-stretch `}>
              <div className=" flex shrink-0 items-center rounded-md bg-purple-100 lg:m-auto p-2 sm:text-3xl text-xl text-purple-500">
                {e.icon}
              </div>
              <h4 className="break-word font-semibold">{e.type}</h4>
            </div>

            <div className="flex min-w-0 flex-col justify-center break-word dark:text-purple-300 text-purple-600">
              {e.institution.map((sub, ok) => (
                <p key={ok}>{sub}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
