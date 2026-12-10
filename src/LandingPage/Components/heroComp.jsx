import React, { Children } from "react";

export default function HeroComp({ img, opacity, children, onImageLoad }) {
  return (
    <div className="relative w-full min-h-[85vh] rounded-3xl overflow-hidden flex items-center bg-[#0F0E17]">
      <img
        src={img}
        alt="hero image"
        onLoad={onImageLoad}
        onError={onImageLoad}
        fetchPriority="high"
        decoding="async"
        className="absolute h-full w-full object-cover object-right"
      />

      <div className={`${opacity} inset-0 absolute rounded-t-2xl`} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-2 sm:px-6 md:px-12 py-16">
        <div className="max-w-lg text-left text-purple-200 font-bold">
          {children}
        </div>
      </div>

      {/* <div className="z-10 absolute text-purple-200 font-bold xl:text-5xl md:p-4 p-2 w-4/5 md:w-2/3 lg:w-2/4 md:mt-40 sm:mt-45 mt-40  space-y-1.5">{children}</div> */}
    </div>
  );
}
