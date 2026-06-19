import React from "react";
import img from "./assets/flight.png.png";
import img2 from "./assets/flight2.png.png";
import img3 from "./assets/flight4.png.png";

export default function Section5() {
  const flights = [
    {
      id: 1,
      img,
      from: "Denmark",
      to: "New York",
      dateFrom: "09 Jun 2024",
      dateTo: "16 Jun 2024",
      price: "$288.15",
      seats: "18 Seats left",
    },
    {
      id: 2,
      img: img2,
      from: "Denmark",
      to: "New York",
      dateFrom: "09 Jun 2024",
      dateTo: "16 Jun 2024",
      price: "$288.15",
      seats: "18 Seats left",
    },
    {
      id: 3,
      img: img3,
      from: "Denmark",
      to: "New York",
      dateFrom: "09 Jun 2024",
      dateTo: "16 Jun 2024",
      price: "$288.15",
      seats: "18 Seats left",
    },
    {
      id: 4,
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      from: "Denmark",
      to: "New York",
      dateFrom: "09 Jun 2024",
      dateTo: "16 Jun 2024",
      price: "$288.15",
      seats: "18 Seats left",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-20 bg-gradient-to-b from-white to-neutral-50">
      <div className="text-center mb-14">
        <h2 className="text-5xl font-black text-neutral-900 tracking-tight mb-3">
          ✈️ Flight Offer Deals
        </h2>
        <p className="text-neutral-600 text-base font-medium">
          Competitive fares for your route-specific searches
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-7">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className="flex bg-gradient-to-br from-white to-neutral-50 rounded-[28px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 border border-neutral-200 group"
          >
            <div className="relative w-40 h-40 overflow-hidden flex-shrink-0">
              <img
                src={flight.img}
                alt={`${flight.from} to ${flight.to}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex gap-3 text-xs font-bold text-neutral-500 mb-3 uppercase tracking-wider">
                  <span>📅 {flight.dateFrom}</span>
                  <span className="text-neutral-400">→</span>
                  <span>📅 {flight.dateTo}</span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-xl font-black text-neutral-900">
                    {flight.from}
                  </h3>
                  <span className="text-2xl text-neutral-400">⇄</span>
                  <h3 className="text-xl font-black text-neutral-900">
                    {flight.to}
                  </h3>
                </div>

                <div className="flex gap-8 mb-4">
                  <div>
                    <p className="text-xs text-neutral-600 font-bold uppercase">
                      Business
                    </p>
                    <h4 className="text-2xl font-black text-neutral-900">
                      {flight.price}
                    </h4>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-600 font-bold uppercase">
                      Business
                    </p>
                    <h4 className="text-2xl font-black text-neutral-900">
                      {flight.price}
                    </h4>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-neutral-200">
                <span className="text-xs text-neutral-500 font-bold">
                  ⏱️ {flight.seats}
                </span>
                <button className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-white px-6 py-2.5 rounded-full hover:shadow-lg font-black text-sm transition-all duration-300 hover:scale-105 active:scale-95">
                  Book Now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 justify-center mt-12">
        <button className="w-11 h-11 font-black bg-white text-neutral-900 border-2 border-neutral-300 rounded-full hover:bg-neutral-50 hover:border-neutral-400 transition-all duration-300 hover:scale-110 active:scale-95 shadow-md">
          ←
        </button>
        <button className="w-11 h-11 font-black bg-white text-neutral-900 border-2 border-neutral-300 rounded-full hover:bg-neutral-50 hover:border-neutral-400 transition-all duration-300 hover:scale-110 active:scale-95 shadow-md">
          →
        </button>
      </div>
    </section>
  );
}
