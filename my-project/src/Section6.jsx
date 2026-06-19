import React from 'react';
import man from "./assets/img-travel.png.png"

export default function TravelFeaturesCopy() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 py-20 font-sans antialiased bg-gradient-to-b from-white to-neutral-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
        
        <div className="bg-gradient-to-br from-[#a3b8fc] to-[#8b9ff0] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden min-h-[520px] shadow-lg hover:shadow-2xl transition-all duration-300">
          <div className="relative z-10">
            <h3 className="text-[32px] font-black text-white tracking-tight mb-3">24/7 Support</h3>
            <p className="text-[15px] text-white/90 font-medium leading-relaxed max-w-[260px]">
              We are here to help, before, during, and even after your trip.
            </p>
          </div>
          
          <div className="space-y-4 relative z-10 mt-auto">
            <div className="bg-white/20 p-2 rounded-[26px] overflow-hidden backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500" 
                alt="Operator 1" 
                className="w-full h-32 object-cover rounded-[22px]"
              />
            </div>
            <div className="bg-white/20 p-2 rounded-[26px] overflow-hidden backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
              <img 
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500" 
                alt="Operator 2" 
                className="w-full h-36 object-cover rounded-[22px]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-7 justify-between">
          
          <div className="bg-gradient-to-br from-[#d2f4d2] to-[#b8e9b8] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden h-[calc(50%-14px)] min-h-[248px] shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="relative z-10">
              <h3 className="text-[32px] font-black text-neutral-900 tracking-tight mb-3">Best Price</h3>
              <p className="text-[15px] text-neutral-800 font-medium leading-relaxed max-w-[220px]">
                Price match within 48 hours of order confirmation
              </p>
            </div>

            <button className="bg-[#fefe03] hover:bg-yellow-300 text-neutral-900 font-black text-[14px] py-3 px-7 rounded-full flex items-center gap-2 w-fit transition-all shadow-md hover:shadow-lg relative z-10 mt-6">
              View More <span className="text-base">→</span>
            </button>

            <img 
              src="https://cdn.pixabay.com/photo/2019/09/11/17/04/airplane-4469344_1280.png" 
              alt="3D Airplane" 
              className="absolute -right-8 top-0 w-48 object-contain pointer-events-none z-10 transform -rotate-6"
            />
          </div>

          <div className="bg-gradient-to-br from-[#b3e5f4] to-[#95d4ed] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden h-[calc(50%-14px)] min-h-[248px] shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="relative z-10">
              <span className="text-[13px] font-black text-neutral-700 tracking-wide block mb-2">Save your time!</span>
              <h3 className="text-[28px] font-black text-neutral-900 tracking-tight leading-[1.25] max-w-[240px]">
                Explore, Book, Soar Your Journey!
              </h3>
            </div>

            <button className="bg-[#fefe03] hover:bg-yellow-300 text-neutral-900 font-black text-[14px] py-3 px-7 rounded-full flex items-center gap-2 w-fit transition-all shadow-md hover:shadow-lg relative z-10 mt-6">
              View More <span className="text-base">→</span>
            </button>

            <div className="absolute right-6 bottom-4 text-7xl opacity-30 transform -rotate-12">
              🌴
            </div>
          </div>

        </div>

        <div className="bg-gradient-to-br from-[#FCFCF3] to-white rounded-[40px] relative overflow-hidden min-h-[520px] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-end border border-neutral-200">
          
          <div className="relative w-full h-full flex items-end">
            <img src={man} alt="Traveler" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            
            <div className="absolute left-8 bottom-12 bg-[#fefe03] w-28 h-28 rounded-full flex flex-col items-center justify-center text-center shadow-2xl transform hover:scale-110 transition-transform duration-300 -rotate-12 border-[4px] border-white z-20">
              <span className="text-[10px] uppercase font-extrabold text-neutral-900">Save</span>
              <span className="text-[28px] font-black text-neutral-950 my-1">39%</span>
              <span className="text-[10px] font-extrabold text-neutral-900">$899</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
