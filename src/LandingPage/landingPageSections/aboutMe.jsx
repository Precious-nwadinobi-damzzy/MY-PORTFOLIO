import React, { useState } from "react";
import { MdEmail } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";
import SubAbout from "../Components/subAbout";
import NavRoutes from "../LandingPageUI/props/navRoutes";
// import { useMyTheme } from "../../components/theme/ThemeProvider";

export default function AboutMe() {
  // const {myTheme, toggleTheme}=useMyTheme()
  const [open, setOpen] = useState(false);

  const phone = "2349023290491";
  const message = "Hi Damzzy, I saw your portfolio";
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <section
      id="about"
      className="scroll-mt-10 md:pr-8 pt-4 px-2 space-y-3 bg-slate-50 dark:bg-black"
    >
      <NavRoutes pass="About Me" />

      <h1 className=" md:text-3xl font-bold font-sans text-purple-500 w-2/3">
        Turning ideas into meaningful digital experiences through thoughtful
        design and effective development
      </h1>

      <SubAbout />

      <article className="md:text-[16px] text-[13px] space-y-1.5 font-serif bg-linear-to-r from-purple-100 via-pink-200 to-purple-200 rounded-tl-full rounded-br-full py-4 md:px-6 px-3 text-purple-500">
        <p>
          I'm a Frontend Developer passionate about building responsive,
          user-friendly, and visually engaging web experiences.
        </p>

        <p>
          I enjoy transforming ideas and designs into functional websites that
          combine clean code, thoughtful design, and a smooth user experience.
        </p>

        <p>
          Beyond writing code, I enjoy understanding problems, exploring
          creative solutions, and building products that serve real needs. I
          believe great frontend development goes beyond making a website look
          good; it's about making it work effectively for the people who use it.
        </p>

        <p>
          I'm continuously improving my skills, exploring better development
          practices, and challenging myself with projects that help me grow as a
          developer. I value collaboration, attention to detail, and the
          willingness to learn, knowing that every project presents an
          opportunity to build something better.
        </p>

        <div className="flex flex-wrap md:text-[14px] sm:text-[12px] text-[10px]  justify-center items-center md:gap-6 gap-3 mt-10">
          <div className="flex gap-2 items-center p-2 rounded-s-2xl bg-purple-50 hover:bg-purple-100 shadow-[inset_0_5px_30px_rgba(0,0,0,0.08)] transition active:translate-y-0.5 active:scale-95 active:bg-purple-100 duration-150 ease-out dark:bg-stone-950">
            <MdEmail className="text-purple-400  text-text-[14px] md:text-2xl" />

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=pnwadinobi5.com&su=Portfolio+Inquiry"
              target="_blank"
              rel="noopener noreferrer"
            >
              pnwadinobi5@gmail.com
            </a>
          </div>

          <div className=" relative inline-block">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex gap-2 items-center p-2 rounded-e-2xl bg-purple-50 hover:bg-purple-100 shadow-[inset_0_5px_30px_rgba(0,0,0,0.08)] transition active:translate-y-0.5 active:scale-95 active:bg-purple-100 duration-150 ease-out cursor-pointer select-auto dark:bg-stone-950"
            >
              <FaPhoneVolume className="text-purple-400 text-[14px] md:text-2xl" />
              <span>09023290491</span>
            </button>

            {/* my options */}

            {open && (
              <div className="absolute left-0 mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-lg p-2 z-20 flex flex-col gap-1 dark:bg-slate-800">
                <a
                  href="tel:+2349023290491"
                  className="p-2 rounded-lg text-sm font-medium text-slate-800 dark:text-purple-200 hover:bg-purple-100 hover:text-purple-700 dark:hover:bg-purple-500 dark:hover:text-purple-100 transition"
                >
                  Call Dialer
                </a>
                <a
                  href={whatsappUrl}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="p-2 rounded-lg text-sm font-medium text-slate-800 dark:text-purple-200 hover:bg-purple-100 hover:text-purple-700 dark:hover:bg-purple-500 dark:hover:text-purple-100 transition"
                >
                  Open Whatsapp
                </a>
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
