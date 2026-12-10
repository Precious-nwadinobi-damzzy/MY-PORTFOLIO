import React from "react";
import {
  FaLinkedin,
  FaSquareInstagram,
  FaSquareXTwitter,
  FaTiktok,
} from "react-icons/fa6";

export default function Sidebar() {
  const socials = [
    {
      label: "TikTok",
      icon: <FaTiktok />,
      link: "https://www.tiktok.com/@damzzysmith"
    },

    {
      label: "Instagram",
      icon: <FaSquareInstagram />,
      link:"https://www.instagram.com/damzzysmith001"
    },

    {
      label: "X",
      icon: <FaSquareXTwitter />,
      link:"https://x.com/damzzysmith44"
    },
    {
      label: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/precious-nwadinobi-3924a32a6"
    },
  ];

  return (
    <section className="rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.2)] p-5 space-y-2.5 lg:space-y-1.5 text-[15px] sticky top-3 max-h-130 min-h-132 lg:block hidden dark:bg-slate-800">
      <div className="flex items-center">
        <div className="w-15">
          <img src="DamzzyLogo.png" alt="my-logo" />
        </div>

        <p className="font-bold font-serif text-xl text-purple-600">
          DAMZZY
        </p>
      </div>

      <div className="border border-gray-200 rounded-2xl shadow-[inset_0_10px_20px_rgba(0,0,0,0.3)]">
        <img
          src="/SnapchatMain.jpg"
          alt="My photo"
          className="rounded-2xl h-52 lg:h-55 w-full"
        />
      </div>

      <div className="font-semibold font-mono space-y-4 leading-4">
        <div>
          <p className="text-[14.5px] uppercase tracking-wider text-purple-700 font-semibold mt-1">Specialty</p>
          <p className=" text-[17px] font-medium text-slate-800 dark:text-purple-300"> Frontend Developer</p>
        </div>

        <div>
          <p className="text-[14.5px] uppercase tracking-wider text-purple-700 font-semibold ">Based in</p>
          <p className="text-[17px] text-slate-600 dark:text-purple-200">
            Umuahia, Abia State, <span>Nigeria</span>
          </p>
        </div>
      </div>

      {/* The Socials */}
      <div className="flex gap-4 mt-4 text-sm">
        {socials.map((e) => (
          <a
            key={e.label}
            href={e.link}
            aria-label={e.label}
            target="_blank"
            rel="noreferrer noopener"
            className="border border-gray-300 rounded-2xl p-2 shadow-[inset_0_10px_20px_rgba(0,0,0,0.1)] hover:bg-gray-100 hover:animate-bounce hover:duration-300 dark:hover:bg-slate-600"
          >
            {e.icon}
          </a>
        ))}
      </div>

      <a href="#contact" className="flex text-sm items-center justify-center bg-purple-600 hover:bg-purple-800 text-white font-medium px-2 py-3 rounded-full transition duration-300 mt-5">
        <p>Let&apos;s Work Together!</p>
      </a>
    </section>
  );
}
