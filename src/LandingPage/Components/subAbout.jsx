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
  return <section className="grid grid-cols-2 gap-y-4 rounded-2xl border border-[var(--border)] bg-[var(--secondary)] p-4 font-bold sm:grid-cols-4 sm:divide-x sm:divide-[var(--border)] sm:py-5">
    {divs.map((e, idx)=>
    <div key={idx} className="flex min-w-0 flex-col items-center justify-center px-1 text-center sm:px-3">
        <div className="text-xl text-[var(--primary)] sm:text-2xl">{e.icon}</div>
        <h2 className="text-2xl text-[var(--primary)] sm:text-3xl">{e.total}</h2>
        <p className="text-[11px] font-medium leading-4 text-[var(--muted-foreground)] sm:text-xs">{e.p}</p>
    </div>
    )}
  </section>;
}
