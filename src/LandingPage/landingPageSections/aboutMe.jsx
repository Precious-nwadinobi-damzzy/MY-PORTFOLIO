import { useState } from "react";
import { MdEmail } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";
import { Popover } from "@base-ui/react/popover";
import SubAbout from "../Components/subAbout";
import NavRoutes from "../LandingPageUI/props/navRoutes";
// import { useMyTheme } from "../../components/theme/ThemeProvider";

export default function AboutMe() {
  const [phoneMenuOpen, setPhoneMenuOpen] = useState(false);

  const phone = "2349023290491";
  const message = "Hi Damzzy, I saw your portfolio";
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <section id="about" className="portfolio-section scroll-mt-10">
      <NavRoutes pass="About Me" />
      <div className="mx-auto mt-5 w-full max-w-5xl space-y-5">
        <h1 className="max-w-3xl text-2xl font-bold leading-tight tracking-tight text-[var(--heading)] sm:text-3xl">
          Turning ideas into meaningful digital experiences through thoughtful
          design and effective development
        </h1>

        <SubAbout />

      <article className="surface-card surface-card-tinted space-y-4 px-4 py-5 text-sm leading-7 text-[var(--body-text)] sm:px-6 sm:py-7 sm:text-base">
        <p className="max-w-[72ch]">
          I'm a Frontend Developer passionate about building responsive,
          user-friendly, and visually engaging web experiences.
        </p>

        <p className="max-w-[72ch]">
          I enjoy transforming ideas and designs into functional websites that
          combine clean code, thoughtful design, and a smooth user experience.
        </p>

        <p className="max-w-[72ch]">
          Beyond writing code, I enjoy understanding problems, exploring
          creative solutions, and building products that serve real needs. I
          believe great frontend development goes beyond making a website look
          good; it's about making it work effectively for the people who use it.
        </p>

        <p className="max-w-[72ch]">
          I'm continuously improving my skills, exploring better development
          practices, and challenging myself with projects that help me grow as a
          developer. I value collaboration, attention to detail, and the
          willingness to learn, knowing that every project presents an
          opportunity to build something better.
        </p>

        <div className="flex flex-col items-center gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-center">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=pnwadinobi5%40gmail.com&su=Portfolio%20Inquiry"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-wrap min-h-12 w-full max-w-[17rem] min-w-0 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--primary)] hover:bg-[var(--subtle-purple)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            <MdEmail className="shrink-0 text-lg text-[var(--primary)]" aria-hidden="true" />
            <span className="break-all">pnwadinobi5@gmail.com</span>
          </a>

          <Popover.Root open={phoneMenuOpen} onOpenChange={setPhoneMenuOpen}>
            <Popover.Trigger
              aria-label="Phone contact options for 09023290491"
              className="inline-flex flex-wrap min-h-12 w-full max-w-[17rem] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--primary)] hover:bg-[var(--subtle-purple)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              <FaPhoneVolume className="text-lg text-[var(--primary)]" aria-hidden="true" />
              <span>09023290491</span>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Positioner side="bottom" align="center" sideOffset={8}>
                <Popover.Popup className="z-50 w-[min(18rem,calc(100vw-2rem))] rounded-xl border border-[var(--border)] bg-[var(--card)] p-2 text-[var(--foreground)] shadow-lg outline-none">
                  <Popover.Title className="px-2 pb-1 pt-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
                    Contact options
                  </Popover.Title>
                  <a
                    href="tel:+2349023290491"
                    onClick={() => setPhoneMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition hover:bg-[var(--subtle-purple)] hover:text-[var(--heading)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    Call Dialer
                  </a>
                  <a
                    href={whatsappUrl}
                    rel="noreferrer noopener"
                    target="_blank"
                    onClick={() => setPhoneMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition hover:bg-[var(--subtle-purple)] hover:text-[var(--heading)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  >
                    Open WhatsApp
                  </a>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
        </div>
      </article>
      </div>
    </section>
  );
}
