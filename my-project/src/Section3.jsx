import React from "react";
import Card from "./Card";

export default function Section3() {
  return (
    <div className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-neutral-900 tracking-tight mb-3">
            Recommended For You
          </h1>
          <p className="text-neutral-600 text-base font-medium">
            The best booking platform you can trust
          </p>
        </div>
        <Card />
      </div>
    </div>
  );
}
