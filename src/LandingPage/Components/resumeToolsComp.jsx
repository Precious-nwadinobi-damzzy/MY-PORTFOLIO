import {
  FaHtml5,
  FaReact,
  FaGit,
  FaGithub,
  FaChrome,
  FaFigma,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { BsCss } from "react-icons/bs";
import { TbBrandTailwind } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

const groups = [
  {
    title: "Languages",
    tools: [
      [<FaHtml5 />, "HTML5"],
      [<IoLogoJavascript />, "JavaScript"],
    ],
  },
  {
    title: "Version control",
    tools: [
      [<FaGit />, "Git"],
      [<FaGithub />, "GitHub"],
    ],
  },
  {
    title: "Frameworks and styling",
    tools: [
      [<FaReact />, "React"],
      [<BsCss />, "CSS"],
      [<TbBrandTailwind />, "Tailwind CSS"],
    ],
  },
  {
    title: "Development and design tools",
    tools: [
      [<VscVscode />, "VS Code"],
      [<FaChrome />, "Chrome DevTools"],
      [<FaFigma />, "Figma"],
    ],
  },
];

export default function ResumeToolsComp() {
  return (
    <section className="min-w-0 py-2">
      <h3 className="rounded-t-2xl border border-[var(--border)] bg-[var(--secondary)] px-4 py-3 text-sm font-semibold text-[var(--heading)] sm:text-base">
        TOOLS AND TECHNOLOGY
      </h3>
      <div className="surface-card surface-card-joined grid gap-5 p-4 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title} className="min-w-0">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
              {group.title}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {group.tools.map(([icon, label]) => (
                <div
                  key={label}
                  className="flex min-h-11 min-w-0 items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--secondary)] px-3 text-sm text-[var(--foreground)]"
                >
                  <span
                    className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[var(--subtle-purple)] text-base text-[var(--primary)]"
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
