import { useCallback, useEffect, useRef, useState } from "react";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import H1Prop from "../LandingPageUI/props/h1Prop";
import NavRoutes from "../LandingPageUI/props/navRoutes";
import { set } from "zod";
// import { userInfo } from "node:os";

// const speed = 40; // autoscroll speed in px per second
// const IDLE_MS = 150; // autoscroll waits this long after the user stops scrolling forward

export default function Portfolio({ portfolio }) {
  // const count = portfolio.length;
  // const carouselRef = useRef(null);
  // const cardRefs = useRef([]);

  // const floatPosition = useRef(0); // my own float scroll position
  // const paused = useRef(false); // true when i scroll backwards
  // const lastUserScroll = useRef(0); // timestamp of the last manual scroll

  // // 3 copies moving to the right. The left edge of the first copy is the real start,
  // // so scrolling back never shows duplicates.
  // const cards = [...portfolio, ...portfolio, ...portfolio];

  // // Width of one full set of cards........(including the gap).
  // const getSetWidth = () => {
  //   const first = cardRefs.current[0];
  //   const second = cardRefs.current[count];
  //   if (!first || !second) return;
  //   return second.offsetLeft - first.offsetLeft;
  // };

  // // Autoscroll loop (continuous, slow, always rightwards).
  // useEffect(() => {
  //   if (!count) return;
  //   let right;
  //   let last = performance.now();

  //   const tick = (now) => {
  //     const run = Math.min(now - last, 100);
  //     last = now;

  //     const carousel = carouselRef.current;
  //     const idle = now - lastUserScroll.current > IDLE_MS;

  //     if (carousel && !paused.current && idle) {
  //       const setWidth = getSetWidth();
  //       floatPosition.current += (speed * run) / 1000;
  //       // after the first set, Jump back one set. The next set looks identical, so the motion appears to continue rightwards without a visible jump.
  //       if (setWidth && floatPosition.current >= setWidth)
  //         floatPosition.current -= setWidth;
  //       carousel.scrollLeft = floatPosition.current;
  //     }

  //     right = requestAnimationFrame(tick);
  //   };

  //   right = requestAnimationFrame(tick);
  //   return () => cancelAnimationFrame(right);
  // }, [count]);

  // const handleScroll = () => {
  //   const carousel = carouselRef.current;
  //   if (!carousel) return;

  //   const slowMo = carousel.scrollLeft;
  //   const delta = slowMo - floatPosition.current;

  //   // Scroll event caused by my own autoscroll
  //   if (Math.abs(delta) <= 1) return;

  //   // Anything else is the user (wheel, touch, drag, scrollbar).
  //   lastUserScroll.current = performance.now();
  //   paused.current = delta < 0; // back = pause, forward = resume from here
  //   floatPosition.current = slowMo;

  //   // Manual forward scrolling also loops infinitely.
  //   const setWidth = getSetWidth();
  //   if (setWidth && slowMo >= setWidth) {
  //     floatPosition.current = slowMo - setWidth;
  //     carousel.scrollLeft = floatPosition.current;
  //   }
  // };

  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const scrollByCard = useCallback((direction = 1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector("[data-carousel-card]");
    const gap =
      Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : 320;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;

    if (direction > 0 && atEnd) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      scrollByCard(1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused, scrollByCard]);

  return (
    <section
      id="portfolio"
      className="scroll-mt-10 relative bg-white py-4 dark:bg-black"
    >
      <NavRoutes pass="Portfolio" className="ml-3" />
      <H1Prop pass="Check out my featured projects" />

      <div className="m-auto mt-4 w-full max-w-full min-w-0">
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <p className="text-sm text-purple-300 dark:text-purple-100">
            {isPaused
              ? "Auto-scroll paused while you explore"
              : "Scroll or use arrows to browse"}
          </p>

          <div className="flex flex-col sm:flex-row  items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                scrollByCard(-1);
              }}
              aria-label="Previous Project"
              className="select-none px-3.5 py-2 rounded-full border border-purple-200 bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-100 hover:bg-purple-50 text-sm font-medium transition active:translate-y-0.5 active:scale-95 active:bg-purple-100 duration-150 ease-out cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                scrollByCard(1);
              }}
              aria-label="Next project"
              className=" select-none px-3.5 py-2 rounded-full border border-purple-200 bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-100 hover:bg-purple-50 text-sm font-medium transition active:translate-y-0.5 active:scale-95 active:bg-purple-100 duration-150 ease-out cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
        <div
          ref={trackRef}
          className="relative flex md:gap-6 gap-3 w-full min-w-0 overflow-x-auto overflow-y-hidden rounded-2xl scrollbar-none max-w-full snap-mandatory snap-x  scroll-smooth pb-3"
          role="region"
          aria-label="Featured projects carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onPointerDown={() => setIsPaused(true)}
          onWheel={() => setIsPaused(true)}
          onTouchStart={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setIsPaused(false);
          }}
        >
          {/* check portfoliocomp.jsx in src/landingPage/Components */}
          {portfolio.map((e, idx) => (
            <article
              key={e.id ?? idx}
              data-carousel-card
              className="snap-start shrink-0 w-72 sm:w-80 md:w-96 bg-purple-700 border-purple-100 rounded-2xl shadow-sm flex-col justify-between"
            >
              <div className="w-full md:h-70 h-50 flex">
                <img
                  src={e.poster}
                  alt={e.label}
                  className="rounded-t-xl w-full"
                />
              </div>
              <div className="flex justify-between px-4 py-2">
                <div>
                  <p className="text-lg font-bold text-[#FFFFFF]">{e.label}</p>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    {e.info}
                  </p>
                  <h4 className="text-[14px] font-bold text-[#ede9fe] mt-1.5">
                    My Contributions
                  </h4>
                  {e.contributions.map((q, idx) => (
                    <li key={idx} className="text-[12px] text-white/90 ">
                      {q}
                    </li>
                  ))}

                  <h4 className="text-[14px] font-bold text-[#ede9fe] my-1.5">
                    Technologies used
                  </h4>
                  <div className="flex gap-2 text-xs flex-wrap items-center justify-center cursor-default">
                    {e.technologies.map((q, idx) => (
                    
                      <p key={idx} className="bg-[#ede9fe] text-[#5b21b6] px-1.5 py-1.5 rounded-full font-medium hover:border-2 hover:border-purple-500">{q}</p>
             
                  ))}
                  </div>
                </div>
                <a
                  href={e.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${e.label}`}
                >
                  <IoArrowForwardCircleOutline className="text-3xl text-white" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
