import React from "react";
import pley from "./assets/Link → googleplay.png.png";
import pley2 from "./assets/Link → appstore.png.png";
import image from "./assets/Background+Border.png";
import search from "./assets/SVG (4).png";
import "./index.css";

export default function Section() {
  return (
    <section className="lg:flex bg-gradient-to-r from-neutral-50 to-blue-50 py-24  justify-between px-12 maga gap-8">
      <div className="flex-1">
        <button className="bg-gradient-to-r from-yellow-300 to-yellow-400 text-neutral-950 py-2.5 px-5 rounded-full font-black text-sm hover:shadow-lg transition-all duration-300 hover:scale-105">
          ✨ Luxury Travel Redefined
        </button>
        <h1 className="text-6xl font-black w-full mt-6 mb-4 text-neutral-950 leading-[1.2]">
          Your Passport to Global Glamour
        </h1>
        <p className="text-neutral-700 text-base w-4/5 mt-6 font-medium leading-relaxed">
          Personalized Travel Experiences • Expert Destination Knowledge •
          Exceptional Customer Service
        </p>
        <div className="lg:flex gap-4 mt-8">
          <img
            src={pley}
            alt="Google Play"
            className="hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
          <img
            src={pley2}
            alt="App Store"
            className="hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
        </div>
      </div>
      <div className=" mt-5 lg:w-[50%] bg-gradient-to-br from-white to-neutral-50 p-10 rounded-[32px]  shadow-2xl border border-white">
        <div className="flex gap-3 items-center mb-6 flex-wrap">
          <button className="bg-neutral-950 text-white py-2.5 px-6 rounded-full font-black text-sm hover:shadow-lg transition-all duration-300 hover:scale-105">
            🎫 Tours
          </button>
          <button className="bg-white text-neutral-900 border-2 border-neutral-200 py-2.5 px-6 rounded-full font-black text-sm hover:bg-neutral-50 transition-all duration-300">
            🏨 Hotels
          </button>
          <button className="bg-white text-neutral-900 border-2 border-neutral-200 py-2.5 px-6 rounded-full font-black text-sm hover:bg-neutral-50 transition-all duration-300">
            🎟️ Tickets
          </button>
          <button className="bg-white text-neutral-900 border-2 border-neutral-200 py-2.5 px-6 rounded-full font-black text-sm hover:bg-neutral-50 transition-all duration-300">
            🚗 Rental
          </button>
          <button className="bg-white text-neutral-900 border-2 border-neutral-200 py-2.5 px-6 rounded-full font-black text-sm hover:bg-neutral-50 transition-all duration-300">
            🎯 Activities
          </button>
        </div>
        <img
          src={image}
          alt="Search"
          className="mt-6 rounded-[20px] shadow-md"
        />
        <div className="flex items-center mt-6 gap-4">
          <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-white p-4 gap-3 rounded-full w-fit flex items-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <img src={search} alt="Search Icon" />
            <span className="font-black text-sm">Search</span>
          </div>
          <p className="text-neutral-600 font-semibold">Need some help? 🤔</p>
        </div>
      </div>
    </section>
  );
}
