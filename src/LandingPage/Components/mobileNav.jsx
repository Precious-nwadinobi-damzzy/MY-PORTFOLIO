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
        <SheetTrigger aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} className="inline-flex size-11 items-center justify-center rounded-xl text-2xl text-[var(--primary)] transition-transform duration-300 hover:bg-[var(--secondary)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
          {menuOpen ? "X" : <IoMenu />}
        </SheetTrigger>

        <SheetContent
          showCloseButton={false}
          aria-label="Mobile navigation"
          className="overflow-y-auto rounded-l-2xl pb-4 pt-2 overscroll-contain"
          style={{
            width: "max-content",
            minWidth: "10rem",
            maxWidth: "80vw",
            maxHeight: "70dvh",
            minHeight: "10rem",
            height: "min-content",
          }}
        >
          <SheetClose aria-label="Close navigation menu" className="sticky left-0 top-1 inline-flex size-11 items-center justify-center rounded-lg text-2xl text-[var(--primary)] transition-transform duration-300 hover:bg-[var(--secondary)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]">
            X
          </SheetClose>
          {/* <SheetHeader className="bg-gray-400">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader> */}

          <nav className="gap-3 flex flex-col items-start ">
            {navs.map((e, idx) => (
              <a
                key={idx}
                href={e.path}
                onClick={()=>{setIsActive(idx); setMenuOpen(false)}}
                className={`min-h-11 flex items-center justify-center rounded-full px-3 py-2 text-[var(--foreground)] transition duration-200 hover:bg-[var(--subtle-purple)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] ${isActive===idx?"bg-[var(--subtle-purple)] font-semibold text-[var(--primary)]":""}`}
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
