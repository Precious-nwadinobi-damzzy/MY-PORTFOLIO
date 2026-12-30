import { useLayoutEffect, useRef, useState, useEffect } from "react";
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
      className={`sticky top-0 z-50 flex items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/90 sm:p-2 p-0.5 text-sm backdrop-blur-md transition-all duration-300 ${isScrolled ? "shadow-[0_4px_6px_-4px_rgba(0,0,0,0.15)]" : "shadow-none"}`}
    >
      <nav
        aria-label="Main navigation"
        className="hidden items-center justify-between gap-5 text-sm text-[var(--primary)] md:flex lg:gap-7"
      >
        {navs.map((e, idx) => (
          <a
            key={idx}
            href={e.path}
            onClick={() => {
              setIsActive(idx);
            }}
            aria-current={isActive === idx ? "location" : undefined}
            className={`inline-flex min-h-10 items-center rounded-full px-3 transition duration-200 hover:bg-[var(--subtle-purple)] hover:text-[var(--primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] ${isActive === idx ? "bg-[var(--subtle-purple)] font-semibold" : ""}`}
          >
            {e.nav}
          </a>
        ))}
      </nav>

      <a
        href="#hero"
        className="flex min-w-0 md:hidden items-center gap-0.5 active:scale-95 active:translate-y-0.5 duration-250 cursor-pointer scroll-mt-20"
      >
        <img
          src="DamzzyLogo.png"
          alt="DAMZZY logo"
          className="size-7 shrink-0 object-contain"
        />

        <p className="font-bold font-serif tracking-wide sm:text-lg text-[11.5px] text-[var(--primary)]">
          DAMZZY
        </p>
      </a>

      <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-6">
        <button
          ref={torchButtonRef}
          type="button"
          onClick={toggleTheme}
          aria-label={
            myTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          aria-pressed={myTheme === "dark"}
          className="group relative z-50 inline-flex size-7 sm:size-10 md:size-11 shrink-0 items-center justify-center rounded-full border border-purple-300/50 bg-white/80 text-[var(--heading)] shadow-sm active:translate-y-0.5 active:scale-95  transition duration-300 hover:scale-105 hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 dark:border-purple-200/20 dark:hover:bg-white/15 dark:border-none dark:bg-white/5 dark:items-end dark:-mb-1"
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

        <a
          href="#contact"
          className="brand-button hidden min-h-10 px-4 md:inline-flex "
        >
          Let&apos;s Talk
        </a>

        <MobileNav onMenuOpenChange={setIsMenuOpen} />
      </div>
    </header>
  );
}
