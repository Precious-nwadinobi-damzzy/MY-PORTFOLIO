import { MdDevices } from "react-icons/md";
import { FaCode, FaSitemap } from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";
import { TfiLayoutMediaCenterAlt } from "react-icons/tfi";
import { VscDebugAll } from "react-icons/vsc";

export default function ResumeCompetenceComp() {
  const competence = [
    {
      icon: <MdDevices />,
      label: "Responsive User Interaction",
      info: "Creating smooth, intuitive and accessible experiences across all devices.",
    },

    {
      icon: <FaCode />,
      label: "Semantic HTML",
      info: "Writing clean, meaningful and SEO-friendly HTML for better structure and accessibility.",
    },

    {
      icon: <FaSitemap />,
      label: "DOM Manipulation",
      info: "Dynamically updating and changing content using JavaScript.",
    },

    {
      icon: <TbWorldWww />,
      label: "Cross Browser Compatibility",
      info: "Ensuring consistent performance and appearance across all major browsers.",
    },

    {
      icon: <TfiLayoutMediaCenterAlt />,
      label: "UI Implementation",
      info: "Turning designs into functional, pixel-perfect web interfaces.",
    },

    {
      icon: <VscDebugAll />,
      label: "Debugging",
      info: "Finding and fixing issues to ensure smooth, reliable and error-free code.",
    },
  ];
  return (
    <section className="min-w-0">
      <h3 className="mb-2 ml-2 w-fit max-w-full rounded-full border border-[var(--border)] bg-[var(--secondary)] px-3 py-1 text-xs font-semibold text-[var(--primary)] sm:ml-0">CORE CAPABILITIES</h3>

      <div className="grid min-w-0 grid-cols-1 gap-x-2 gap-y-3 sm:p-2 sm:grid-cols-2">
        {competence.map((e) => (
          <div
            key={e.label}
            className="surface-card flex min-w-0 items-start gap-3 p-3 text-[var(--primary)]"
          >
            <div className="shrink-0 text-2xl sm:text-3xl">{e.icon}</div>

            <div className="min-w-0">
              <h3 className="break-words text-sm font-semibold text-[var(--foreground)] sm:text-base">{e.label}</h3>
              <p className="break-words text-xs leading-5 text-[var(--body-text)] sm:text-sm">{e.info}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
