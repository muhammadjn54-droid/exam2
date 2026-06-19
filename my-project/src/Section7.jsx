import React from "react";
import shoga from "./assets/img-love.png (1).png";

export default function WhyChooseUs() {
  const features = [
    {
      icon: "🛡️",
      title: "Security Assurance",
      desc: "Demonstrates commitment to user data security through encryption and secure payment practices.",
    },
    {
      icon: "🎧",
      title: "Customer Support",
      desc: "Demonstrates commitment to user data security through encryption and secure payment practices.",
    },
    {
      icon: "📋",
      title: "Transparent Policies",
      desc: "Demonstrates commitment to user data security through encryption and secure payment practices.",
    },
    {
      icon: "🏅",
      title: "Reputable Affiliations",
      desc: "Demonstrates commitment to user data security through encryption and secure payment practices.",
    },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-orange-50 to-white py-16 md:py-24 px-6 md:px-12 overflow-hidden font-sans min-h-[600px] flex items-center relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative w-full">
        
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-1">
          <img
            className="w-full max-w-[400px] lg:max-w-full h-auto object-contain"
            src={shoga}
            alt="Why Choose Us"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-2">
          <div className="mb-12 text-left">
            <h2 className="text-4xl md:text-5xl font-black text-neutral-900 tracking-tight mb-3">
              You will love us
            </h2>
            <p className="text-base text-neutral-600 font-medium">
              Because more than 268 other customers have loved us too
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-4 items-start group">
                <div className="w-14 h-14 rounded-[16px] bg-white flex items-center justify-center shadow-md hover:shadow-lg shrink-0 text-2xl group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <div className="flex flex-col">
                  <h4 className="text-[18px] font-black text-neutral-900 mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-[14px] text-neutral-600 font-medium leading-relaxed mb-2">
                    {feature.desc}
                  </p>
                  <a
                    href="#"
                    className="text-[14px] font-black text-neutral-900 hover:text-blue-600 transition-colors duration-300 flex items-center gap-1"
                  >
                    Learn More <span className="text-xs">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="absolute bottom-8 right-12 hidden md:flex items-end gap-3 opacity-80 pointer-events-none select-none">
        <span className="text-3xl transform rotate-12 hover:rotate-0 transition-transform duration-300">
          ⭐
        </span>
        <span className="text-5xl transform -rotate-12 hover:rotate-0 transition-transform duration-300">
          ⭐
        </span>
      </div>
    </div>
  );
}