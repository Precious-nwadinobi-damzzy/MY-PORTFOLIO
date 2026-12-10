import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import MobileNav from "../Components/mobileNav";
import { useMyTheme } from "../../components/theme/ThemeProvider";
import { LuFlashlight, LuFlashlightOff } from "react-icons/lu";

export default function Header() {
  const { myTheme, toggleTheme } = useMyTheme();

  const [isActive, setIsActive] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const torchButtonRef = useRef(null);

  useLayoutEffect(() => {
    const updateTorchPosition = () => {
      const button = torchButtonRef.current;
      if (!button) return;

      const bounds = button.getBoundingClientRect();
      document.documentElement.style.setProperty(
        "--torch-origin-x",
        `${bounds.left + bounds.width / 2}px`,
      );
      document.documentElement.style.setProperty(
        "--torch-origin-y",
        `${bounds.bottom}px`,
      );
    };

    updateTorchPosition();
    const frame = window.requestAnimationFrame(updateTorchPosition);
    window.addEventListener("resize", updateTorchPosition);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateTorchPosition);
    };
  }, [isMenuOpen]);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navs = [
    {
      nav: "Home",
      path: "#hero",
    },

    {
      nav: "About Me",
      path: "#about",
    },
    {
      nav: "Portfolio",
      path: "#portfolio",
    },
    {
      nav: "Resume",
      path: "#resume",
    },
    {
      nav: "Contact",
      path: "#contact",
    },
  ];

  return (
    <header
      className={`flex justify-between p-1 items-center text-[14px] font-mono sticky z-50 top-0 bg-gray-100 dark:bg-[#0F1123]/80 transition-all duration-300 backdrop:blur-md ${isScrolled ? "shadow-[0_8px_6px_-6px_rgba(0,0,0,0.2)] border-b border-b-white dark:shadow-black/40 dark:border-b dark:border-white/15" : "shadow-none"} `}
    >
      <nav className="max-w-7xl px-6 md:flex items-center justify-between gap-8 hidden text-purple-600 dark:text-purple-100">
        {navs.map((e, idx) => (
          <a
            key={idx}
            href={e.path}
            onClick={() => {
              setIsActive(idx);
            }}
            className={` hover:bg-purple-600 hover:-translate-y-1  duration-300 active:scale-95 active:translate-y-0.5 transition-discrete hover:px-2 px-2  hover:rounded-full hover:text-white  ${isActive === idx ? "bg-purple-600 rounded-full text-white" : ""}`}
          >
            {e.nav}
          </a>
        ))}
      </nav>

      <a
        href="#hero"
        className="flex md:hidden items-center active:scale-95 active:translate-y-0.5 duration-250 cursor-pointer scroll-mt-20"
      >
        <div className="sm:w-10 w-6.5">
          <img src="DamzzyLogo.png" alt="my-logo" />
        </div>

        <p className="font-bold font-serif sm:text-lg text-[12px] text-purple-600">DAMZZY</p>
      </a>

      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-6">
        <button
          ref={torchButtonRef}
          type="button"
          onClick={toggleTheme}
          aria-label={
            myTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          aria-pressed={myTheme === "dark"}
          className="group relative z-50 inline-flex size-7 sm:size-10 md:size-11 shrink-0 items-center justify-center rounded-full border border-purple-300/50 bg-white/80 text-purple-700 shadow-sm active:translate-y-0.5 active:scale-95  transition duration-300 hover:scale-105 hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 dark:hover:text-white dark:border-purple-200/20 dark:text-purple-300 dark:hover:bg-white/15 dark:border-none dark:bg-white/5 dark:items-end dark:-mb-1"
        >
          {myTheme === "dark" ? (
            <LuFlashlightOff
              className="size-5 sm:size-7 md:size-9 rotate-180"
              aria-hidden="true"
            />
          ) : (
            <LuFlashlight
              className="size-5 sm:size-7 md:size-9 rotate-180"
              aria-hidden="true"
            />
          )}
        </button>

        <div className="hidden w-25 justify-center rounded-3xl bg-purple-600 p-2 text-white transition hover:bg-purple-800 active:translate-y-0.5 active:scale-95 duration-150 ease-out cursor-pointer select-none md:flex">
          <a href="#contact">Let's Talk</a>
        </div>

        <MobileNav onMenuOpenChange={setIsMenuOpen} />
      </div>
    </header>
  );
}
