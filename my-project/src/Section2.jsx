import React from "react";
import Swaipers from "./Swaipers";
import "./index.css";

export default function Section2() {
  return (
    <div className="py-20 px-4 bg-gradient-to-b from-white to-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-neutral-900 tracking-tight mb-3">
            Popular Destinations
          </h1>
          <p className="text-base text-neutral-600 font-medium">
            Navigate the Globe with Confidence
          </p>
        </div>
        <Swaipers />
      </div>
    </div>
  );
}
