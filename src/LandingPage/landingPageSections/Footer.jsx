import React from "react";
import {
  FaLinkedin,
  FaSquareInstagram,
  FaSquareXTwitter,
  FaTiktok,
} from "react-icons/fa6";

export default function Footer({ logo = true }) {
  const socials = [
    {
      label: "TikTok",
      icon: <FaTiktok />,
      link: "https://www.tiktok.com/@damzzysmith",
    },

    {
      label: "Instagram",
      icon: <FaSquareInstagram />,
      link: "https://www.instagram.com/damzzysmith001",
    },

    {
      label: "X",
      icon: <FaSquareXTwitter />,
      link: "https://x.com/damzzysmith44",
    },
    {
      label: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/precious-nwadinobi-3924a32a6",
    },
  ];

  return (
    <section className="bg-white border border-purple-100 rounded-3xl sm:p-6 px-2 py-3 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 lg:hidden dark:bg-slate-950">
      <div>
        <div className="sm:flex items-center hidden">
          <div className="w-10">
            <img src="DamzzyLogo.png" alt="Damzzy logo" />
          </div>

          <p className="font-bold font-serif text-lg text-purple-600">DAMZZY</p>
        </div>

        <div className="border border-gray-400 rounded-2xl shadow-[inset_0_20px_50px_rgba(0,0,0,1.5)]">
          <img
            src="/SnapchatMain.jpg"
            alt="Damzzy photo"
            className="rounded-2xl sm:h-28 h-100 w-full object-cover object-top border border-purple-300 shrink-0"
          />
        </div>
      </div>

      <div className="font-semibold font-mono space-y-4 leading-4 sm:text-[15px] text-[13px]">
        <div>
          <p className="sm:text-[15px] text-sm uppercase tracking-wider text-purple-700 font-semibold mt-1">
            Specialty
          </p>
          <p className="sm:text-[17px] text-[16px] font-medium text-slate-800 dark:text-purple-300">
            {" "}
            Frontend Developer
          </p>
        </div>

        <div>
          <p className="sm:text-[15px] text-sm uppercase tracking-wider text-purple-700 font-semibold mt-2">
            Based in
          </p>
          <p className="sm:text-[17px] text-[16px] text-slate-600 dark:text-purple-200">
            Umuahia, Abia State, <span>Nigeria</span>
          </p>
        </div>

        {/* The Socials */}
        <div className=" flex flex-row flex-1 flex-wrap sm:items-end gap-4 ">
          {socials.map((e) => (
            <a
              key={e.label}
              href={e.link}
              aria-label={e.label}
              target="_blank"
              rel="noreferrer noopener"
              className=" flex items-center justify-center w-fit border border-gray-300 rounded-2xl p-2 shadow-[inset_0_10px_20px_rgba(0,0,0,0.1)] hover:bg-gray-100 hover:animate-bounce hover:duration-300 dark:hover:bg-slate-600"
            >
              {e.icon}
            </a>
          ))}
        </div>
      </div>

      <a href="#contact" className="flex text-sm sm:text-xs items-center justify-center bg-purple-600 hover:bg-purple-800 text-white font-medium sm:px-6 py-3 px-1 rounded-full transition duration-300 m-auto sm:m-0">
        <p >Let&apos;s Work Together!</p>
      </a>
    </section>
  );
}
