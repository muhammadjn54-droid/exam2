import React from "react";

export default function Section4() {
  const stats = [
    { id: 1, value: "168k", label: "Happy Clients", icon: "😊" },
    { id: 2, value: "+45k", label: "Destinations", icon: "🌍" },
    { id: 3, value: "+49", label: "Global Branch", icon: "🌐" },
    { id: 4, value: "+26k", label: "Campaigns", icon: "📢" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="bg-gradient-to-r from-neutral-950 to-neutral-800 rounded-[40px] py-16 shadow-2xl">
        <div className="flex flex-wrap justify-center items-center text-center text-white">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`px-8 py-6 flex flex-col items-center ${idx !== stats.length - 1 ? "border-r border-neutral-700" : ""}`}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <h3 className="text-5xl font-black mb-2">{stat.value}</h3>
              <p className="text-sm text-neutral-400 font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
