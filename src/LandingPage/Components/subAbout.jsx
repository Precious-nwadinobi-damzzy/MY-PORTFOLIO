import React from "react";
import { IoPersonOutline } from "react-icons/io5";
import { BsEmojiSmile } from "react-icons/bs";
import { LiaMedalSolid } from "react-icons/lia";
import { SlGlobe } from "react-icons/sl";

export default function SubAbout() {
  const divs = [
    {
      icon: <IoPersonOutline />,
      total: "10+",
      p: "Projects Completed",
    },
    {
      icon: <BsEmojiSmile />,
      total: "8+",
      p: "Good Reviews",
    },
    {
      icon: <LiaMedalSolid />,
      total: "1+",
      p: "Years of Experience",
    },
    {
      icon: <SlGlobe />,
      total: "2+",
      p: "Organisations Served",
    },
  ];
  return <section className={`grid md:grid-cols-4 grid-cols-2 space-y-3 space-x-3 font-bold bg-purple-50 md:divide-x divide-pink-300 rounded-2xl pt-2 dark:bg-gray-900 `}>
    {divs.map((e, idx)=>
    <div key={idx} className={` flex flex-col flex-wrap items-center justify-center md:px-6 px-1 ${idx % 2 === 0 ? "border-r border-pink-300" : ""}`}>
        <div className="md:text-3xl sm:text-2xl text-xl text-purple-500">{e.icon}</div>
        <h2 className="md:text-4xl sm:text-3xl text-2xl text-purple-300">{e.total}</h2>
        <p className="md:text-[13px] sm:text-[12px] text-[10px] font-medium">{e.p}</p>
    </div>
    )}
  </section>;
}
