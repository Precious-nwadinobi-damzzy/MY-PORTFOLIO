import React from "react";

export default function H1Prop({ pass }) {
  return (
    <div>
      <h1 className="font-bold text-xl md:text-3xl lg:text-4xl text-purple-500 text-center my-3">
        {pass}
      </h1>
    </div>
  );
}
