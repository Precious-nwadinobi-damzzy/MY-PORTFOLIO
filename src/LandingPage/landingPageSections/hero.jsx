import HeroComp from "../Components/heroComp";
import { HiArrowDownOnSquareStack } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";

export default function Hero() {
  return (
    <div id="hero" className="scroll-mt-20">
      <HeroComp
        img={"/myHerobg.png"}
        opacity={
          "bg-gradient-to-b from-slate-950/5 via-slate-950/40 to-slate-950/90 sm:bg-gradient-to-r sm:from-slate-950/95 sm:via-slate-950/75 sm:to-transparent"
        }
      >
        <div className="w-full max-w-xl">
          <p
            className="mb-4 inline-flex w-fit select-none items-center justify-center rounded-full border border-purple-200/50 bg-purple-950/80 px-3 py-1.5 text-xs font-semibold tracking-wide text-white shadow-lg shadow-purple-950/20 backdrop-blur-md"
          >
            Welcome to my creative space
          </p>
          <p className="text-[clamp(1.5rem,6vw,2.25rem)] leading-[1.1] sm:text-3xl">
            I'm{" "}
            <span className="text-purple-300 animate-pulse">
              Precious Nwadinobi Onyinyechi
            </span>
            ,
            <span className="block sm:inline"> a Frontend Web Developer.</span>
          </p>

          <div className="mt-5 flex w-fit max-w-full cursor-default flex-col items-start gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="https://github.com/Precious-nwadinobi-damzzy"
              rel="noopener noreferrer"
              target="_blank"
              className="brand-button border border-white/15 shadow-lg shadow-purple-900/30 transition-transform hover:-translate-y-1"
            >
              {/* w-2/8 sm:w-28 md:w-2/8 */}
              View My Works
              <span className="sm:text-lg text-sm">
                <FaGithub />
              </span>
            </a>
            {/* .................................................... */}
            <a
              href="/doc/Miss_Precious_O_Nwadinobi_Resume.pdf"
              download="Miss_Precious_O_Nwadinobi_Resume.pdf"
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:text-purple-100 sm:px-6"
            >
              Download CV{" "}
              <span className="sm:text-[17px] text-[14px]">
                <HiArrowDownOnSquareStack />
              </span>
            </a>
          </div>
        </div>
      </HeroComp>
    </div>
  );
}
