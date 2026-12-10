import React from "react";
import HeroComp from "../Components/heroComp";
import { HiArrowDownOnSquareStack } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";

export default function Hero({ onHeroReady }) {
  return (
    <div id="hero" className="scroll-mt-20">
      <HeroComp
        onImageLoad={onHeroReady}
        img={"/myHerobg.png"}
        opacity={
          "bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-transparent"
        }
      >
        <div className="w-4/5 sm:w-4/4  md:w-4/5 lg:w-5/5 ">
          <p
            className="lg:text-[13px] md:text-[12px] sm:text-[9px] text-[7px] p-2 rounded-full w-fit border border-stone-200
       text-center flex items-center justify-center select-none"
          >
            💜Welcome to my creative space💜
          </p>
          <p className="text-lg sm:text-3xl md:text-3xl ">
            I'm{" "}
            <span className="text-purple-400 animate-pulse">
              Precious Nwadinobi Onyinyechi
            </span>
            ,
            <span className="block sm:inline"> a Frontend Web Developer.</span>
          </p>

          <div className="lg:text-[15px] md:text-[13px] text-[10px] flex sm:flex-row flex-col md:gap-10 gap-4 md:mt-6 mt-2 w-5/4 cursor-default">
            <a
              href="https://github.com/Precious-nwadinobi-damzzy"
              rel="noopener noreferrer"
              target="_blank"
              className="inline-flex  items-center justify-center w-fit text-center border hover:-translate-y-1.5 duration-500 bg-purple-600 hover:bg-purple-700 text-white font-medium px-4 sm:px-6 py-3 rounded-full transition-all shadow-lg shadow-purple-900/30  hover:text-purple-100 gap-2"
            >
              {/* w-2/8 sm:w-28 md:w-2/8 */}
              View my works
              <span className="sm:text-lg text-sm">
                <FaGithub />
              </span>
            </a>
            {/* .................................................... */}
            <a
              href="/public/doc/Miss_Precious_O_Nwadinobi_Resume.pdf"
              download="Miss_Precious_O_Nwadinobi_Resume.pdf"
              className="inline-flex gap-2 items-center w-fit hover:-translate-y-1.5 duration-500 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-medium px-5 sm:px-6 py-3 rounded-full transition-all hover:text-purple-100 text-center"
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
