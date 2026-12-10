import React from "react";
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

export default function ResumeToolsComp() {
  const tools = [
    // language
    {
      icon: <FaHtml5 />,
      label: "HTML5",
    },

    {
      icon: <IoLogoJavascript />,
      label: "JavaScript",
    },

    // Frameworks and Styling
    {
      icon: <BsCss />,
      label: "CSS",
    },

    {
      icon: <TbBrandTailwind />,
      label: "Tailwind CSS",
    },

    {
      icon: <FaReact />,
      label: "React",
    },

    // Version control
    {
      icon: <FaGit />,
      label: "Git",
    },

    {
      icon: <FaGithub />,
      label: "GitHub",
    },

    // Dev Tools

    {
      icon: <VscVscode />,
      label: "VSCode",
    },

    {
      icon: <FaChrome />,
      label: "Chrome Dev Tools",
    },
    {
      icon: <FaFigma />,
      label: "Figma",
    },
  ];

  return (
    <section className="min-w-0 py-2">
      <h4 className="font-semibold text-purple-100 px-2 bg-purple-400 rounded-t-2xl border dark:border-white/20 border-purple-500/40 dark:hover:border-purple-500/40 transition text-[12px] sm:text-lg">
        TOOLS AND TECHNOLOGY
      </h4>

      <div className="space-y-6 bg-purple-200 py-2 px-4 rounded-b-2xl dark:bg-purple-900 content-start border dark:border-white/20 border-purple-500/40 dark:hover:border-purple-500/60  transition">
        {/* THis is the container holding two containers at a time */}
        <div className="sm:flex gap-6 items-center sm:flex-row md:block lg:flex md:space-y-3 space-y-6">

            
            <div>
            <p className="resumeToolsCategory">Language</p>
        <div className="flex flex-wrap gap-x-4 gap-y-3">
          {tools.slice(0, 2).map((e, idx) => (
            <div key={idx} className="resumeToolsKey">
              <div className="resumeToolsKeyIcon">
                {e.icon}
              </div>
              <p>{e.label}</p>
            </div>
          ))}
        </div>
        </div>

        <div>
            <p className="resumeToolsCategory">Frameworks and Styling</p>
        <div className="flex flex-wrap gap-x-4 gap-y-3">
          {tools.slice(2, 5).map((e, idx) => (
            <div key={idx} className="resumeToolsKey">
              <div className="resumeToolsKeyIcon">
                {e.icon}
              </div>
              <p>{e.label}</p>
            </div>
          ))}
        </div>
        </div>
        </div>

         {/* THis is the container holding tow containers at a time */}
        <div className="sm:flex gap-20 items-center sm:flex-row lg:flex md:block md:space-y-3 space-y-6">
            <div>
            <p className="resumeToolsCategory">Version Control</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {tools.slice(5, 7).map((e, idx) => (
            <div key={idx} className="resumeToolsKey">
              <div className="resumeToolsKeyIcon">
                {e.icon}
              </div>
              <p>{e.label}</p>
            </div>
          ))}
        </div>
        </div>

        <div>
            <p className="resumeToolsCategory">Dev Tools</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {tools.slice(7, 10).map((e, idx) => (
            <div key={idx} className="resumeToolsKey">
              <div className="resumeToolsKeyIcon">
                {e.icon}
              </div>
              <p>{e.label}</p>
            </div>
          ))}
        </div>
        </div>
        </div>
      </div>
    </section>
  );
}
