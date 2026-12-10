import React from "react";

export default function NavRoutes({pass, className}) {
  return (
    <div>
      <p
        className={`rounded-full border border-gray-300 text-purple-300 px-2 w-fit shadow-md text-center text-[14px] font-semibold select-none ${className}`}
      >
        {pass}
      </p>
    </div>
  );
}
