import React from "react";
import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function MobileNav({ onMenuOpenChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isActive, setIsActive]=useState(false)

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
    <div className="md:hidden flex">
      <Sheet
        open={menuOpen}
        onOpenChange={(open) => {
          setMenuOpen(open);
          onMenuOpenChange?.(open);
        }}
      >
        <SheetTrigger className="inline-flex size-8 items-center justify-center text-2xl text-purple-600 transition-transform duration-300 active:scale-75">
          {menuOpen ? "X" : <IoMenu />}
        </SheetTrigger>

        <SheetContent
          showCloseButton={false}
          className="pt-2 pb-4 rounded-l-2xl overflow-y-auto overscroll-contain"
          style={{
            width: "max-content",
            minWidth: "10rem",
            maxWidth: "80vw",
            maxHeight: "70dvh",
            minHeight: "10rem",
            height: "min-content",
          }}
        >
          <SheetClose className="left-32 top-1 inline-flex size-6 items-center justify-center text-2xl text-purple-600 dark:text-purple-600 sticky active:scale-75  duration-300 transition-transform">
            X
          </SheetClose>
          {/* <SheetHeader className="bg-gray-400">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader> */}

          <nav className="gap-8 flex flex-col items-start">
            {navs.map((e, idx) => (
              <a
                key={idx}
                href={e.path}
                onClick={()=>{setIsActive(idx); setMenuOpen(false)}}
                className={`whitespace-nowrap px-2 text-purple-800 active:scale-95 active:translate-y-0.5 duration-300 dark:text-purple-100 hover:bg-purple-700 hover:-translate-y-1 hover:rounded-full hover:text-white  ${isActive===idx?"bg-purple-700 rounded-full text-white":""}`}
              >
                {e.nav}
              </a>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
