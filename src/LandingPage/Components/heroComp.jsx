export default function HeroComp({ img, opacity, children, onImageLoad }) {
  return (
    <div className="relative flex min-h-[calc(100svh-3.5rem)] w-full items-end overflow-hidden rounded-b-3xl bg-[#0F0E17] sm:min-h-[76vh] sm:items-center lg:min-h-[85vh]">
      <img
        src={img}
        alt=""
        onLoad={onImageLoad}
        onError={onImageLoad}
        fetchPriority="high"
        decoding="async"
        className="absolute size-full object-cover object-[center_22%] sm:object-center lg:object-[center_38%]"
      />

      <div className={`${opacity} inset-0 absolute rounded-t-2xl`} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 pt-20 sm:px-6 sm:py-16 md:px-12 lg:py-20">
        <div className="max-w-lg text-left font-bold text-purple-100">
          {children}
        </div>
      </div>

      {/* <div className="z-10 absolute text-purple-200 font-bold xl:text-5xl md:p-4 p-2 w-4/5 md:w-2/3 lg:w-2/4 md:mt-40 sm:mt-45 mt-40  space-y-1.5">{children}</div> */}
    </div>
  );
}
