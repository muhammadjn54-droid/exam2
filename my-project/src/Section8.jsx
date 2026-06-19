import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Импорти стилҳои зарурии Swiper
import "swiper/css";
import "swiper/css/navigation";

// Маълумот барои Слайдери 1
const destinations = [
  {
    id: 1,
    title: "Eiffel Tower",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400",
  },
  {
    id: 2,
    title: "Machu Picchu",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94adb1?w=400",
  },
  {
    id: 3,
    title: "Great Wall",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1508804185872-d7badad00f74?w=400",
  },
  {
    id: 4,
    title: "Statue of Liberty",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?w=400",
  },
  {
    id: 5,
    title: "Taj Mahal",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400",
  },
  {
    id: 6,
    title: "Opera House",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=400",
  },
  {
    id: 7,
    title: "Colosseum",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400",
  },
  {
    id: 8,
    title: "Grand Canyon",
    tours: "356 Tours",
    img: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?w=400",
  },
];

const popularDestinations = [
  {
    id: 1,
    name: "Venice",
    tours: "356 Tours",
    activities: "248 Activities",
    img: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?w=500",
  },
  {
    id: 2,
    name: "Amsterdam",
    tours: "356 Tours",
    activities: "248 Activities",
    img: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=500",
  },
  {
    id: 3,
    name: "Budapest",
    tours: "356 Tours",
    activities: "248 Activities",
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500",
  },
  {
    id: 4,
    name: "Lisbon",
    tours: "356 Tours",
    activities: "248 Activities",
    img: "https://images.unsplash.com/photo-1509840841025-9088ba78a826?w=500",
  },
  {
    id: 5,
    name: "London",
    tours: "356 Tours",
    activities: "248 Activities",
    img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=500",
  },
  {
    id: 6,
    name: "Ottawa",
    tours: "356 Tours",
    activities: "248 Activities",
    img: "https://images.unsplash.com/photo-1501952440803-72c759706645?w=500",
  },
  {
    id: 7,
    name: "Paris",
    tours: "356 Tours",
    activities: "248 Activities",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500",
  },
];

export default function TravelPage() {
  return (
    <div className="w-full bg-white font-sans antialiased select-none">
      <section className="py-16 max-w-7xl mx-auto px-4 relative group">
        <div className="mb-8">
          <h2 className="text-[36px] font-black text-neutral-900 tracking-tight mb-2">Popular Destinations</h2>
          <p className="text-[14px] text-neutral-500 font-medium">Discover the best travel experiences</p>
        </div>
        <Swiper
          modules={[Navigation]}
          navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
          spaceBetween={16}
          slidesPerView={2}
          breakpoints={{
            480: { slidesPerView: 3 },
            768: { slidesPerView: 5 },
            1024: { slidesPerView: 8 },
          }}
          className="w-full"
        >
          {destinations.map((item) => (
            <SwiperSlide
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <div className="w-[110px] h-[160px] sm:w-[120px] sm:h-[175px] rounded-[60px] overflow-hidden mb-3 shadow-md border-2 border-neutral-100 hover:shadow-lg hover:border-neutral-200 transition-all duration-300">
                <img
                  src={item.img}
                  alt={item.title}
                  class="w-full h-full object-cover hover:scale-110 transition-transform duration-400"
                />
              </div>
              <h4 className="text-[14px] font-bold text-neutral-900 tracking-tight whitespace-nowrap">
                {item.title}
              </h4>
              <p className="text-[11px] text-neutral-500 font-semibold mt-0.5">
                {item.tours}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="custom-prev absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 flex items-center justify-center text-sm font-bold shadow-md hover:shadow-lg hover:bg-neutral-50 transition-all z-10 cursor-pointer disabled:opacity-40 border border-neutral-200">
          ←
        </button>
        <button className="custom-next absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 flex items-center justify-center text-sm font-bold shadow-md hover:shadow-lg hover:bg-neutral-50 transition-all z-10 cursor-pointer disabled:opacity-40 border border-neutral-200">
          →
        </button>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 bg-gradient-to-b from-white to-neutral-50">
        <div className="text-center mb-12">
          <h2 className="text-[42px] font-black text-neutral-900 tracking-tight mb-3">Why Choose Us</h2>
          <p className="text-[15px] text-neutral-600 font-medium">Experience the best travel services with us</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          <div className="bg-gradient-to-br from-[#a3b8fc] to-[#8b9ff0] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden min-h-[520px] shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="relative z-10">
              <h3 className="text-[32px] font-black text-white tracking-tight mb-3">
                24/7 Support
              </h3>
              <p className="text-[15px] text-white/90 font-medium leading-relaxed max-w-[260px]">
                We are here to help, before, during, and even after your trip.
              </p>
            </div>
            <div className="space-y-4 relative z-10 mt-auto">
              <div className="bg-white/20 p-2 rounded-[26px] overflow-hidden backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500"
                  alt="Op 1"
                  class="w-full h-32 object-cover rounded-[22px]"
                />
              </div>
              <div className="bg-white/20 p-2 rounded-[26px] overflow-hidden backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500"
                  alt="Op 2"
                  class="w-full h-36 object-cover rounded-[22px]"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-7 justify-between">
            <div className="bg-gradient-to-br from-[#d2f4d2] to-[#b8e9b8] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden h-[calc(50%-14px)] min-h-[248px] shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="relative z-10">
                <h3 className="text-[32px] font-black text-neutral-900 tracking-tight mb-3">
                  Best Price
                </h3>
                <p className="text-[15px] text-neutral-800 font-medium max-w-[220px]">
                  Price match within 48 hours of order confirmation
                </p>
              </div>
              <button className="bg-[#fefe03] text-neutral-900 font-bold text-[14px] py-3 px-7 rounded-full w-fit mt-6 hover:bg-yellow-300 shadow-md hover:shadow-lg transition-all duration-300">
                View More →
              </button>
              <img
                src="https://cdn.pixabay.com/photo/2019/09/11/17/04/airplane-4469344_1280.png"
                alt="Plane"
                class="absolute -right-8 top-0 w-48 object-contain transform -rotate-6"
              />
            </div>

            <div className="bg-gradient-to-br from-[#b3e5f4] to-[#95d4ed] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden h-[calc(50%-14px)] min-h-[248px] shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div>
                <span className="text-[13px] font-bold text-neutral-700 block mb-2">
                  Save your time!
                </span>
                <h3 className="text-[28px] font-extrabold text-neutral-900 tracking-tight leading-[1.25] max-w-[240px]">
                  Explore, Book, Soar Your Journey!
                </h3>
              </div>
              <button className="bg-[#fefe03] text-neutral-900 font-bold text-[14px] py-3 px-7 rounded-full w-fit mt-6 hover:bg-yellow-300 shadow-md hover:shadow-lg transition-all duration-300">
                View More →
              </button>
              <div className="absolute right-6 bottom-4 text-7xl opacity-30 transform -rotate-12">
                🌴
              </div>
            </div>
          </div>

          <div className="bg-[#fbfbe9] rounded-[40px] relative overflow-hidden min-h-[520px] shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col justify-end">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600"
              alt="Travelers"
              class="w-full h-full object-cover absolute inset-0 hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute left-8 bottom-12 bg-[#fefe03] w-28 h-28 rounded-full flex flex-col items-center justify-center text-center shadow-2xl transform hover:scale-110 transition-transform duration-300 -rotate-12 border-[4px] border-white z-20">
              <span className="text-[10px] uppercase font-extrabold text-neutral-900">Save</span>
              <span className="text-[28px] font-black text-neutral-950 my-1">39%</span>
              <span className="text-[10px] font-extrabold text-neutral-900">$899</span>
            </div>
          </div>

        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-[48px] font-black text-neutral-900 tracking-tight mb-3">Popular Destinations</h2>
          <p className="text-[15px] text-neutral-600 font-medium">Favorite destinations based on customer reviews</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {["Categories", "Duration", "Review / Rating", "Price range"].map(
            (filter, idx) => (
              <button
                key={idx}
                className="bg-white text-neutral-800 font-bold text-[13px] py-3 px-6 rounded-full flex items-center gap-2 border-2 border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 transition-all duration-300 shadow-sm"
              >
                {filter} <span className="text-[10px] text-neutral-500">▼</span>
              </button>
            ),
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
          {popularDestinations.map((dest, idx) => {
            const colors = ["#FFE5CC", "#D4E6F1", "#D5F4E6", "#FCE4EC"];
            const bgColor = colors[idx % colors.length];
            return (
              <div
                key={dest.id}
                className="rounded-[32px] p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden hover:scale-105 hover:-translate-y-1"
                style={{ backgroundColor: bgColor }}
              >
                <div>
                  <div className="w-full h-44 rounded-[24px] overflow-hidden mb-5 bg-neutral-200">
                    <img
                      src={dest.img}
                      alt={dest.name}
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-[18px] font-black text-neutral-900 mb-1 px-2">
                    {dest.name}
                  </h3>
                </div>
                <div className="flex items-center justify-between mt-4 px-2">
                  <span className="text-[12px] text-neutral-600 font-semibold">{dest.tours}, {dest.activities}</span>
                  <button className="w-8 h-8 rounded-full bg-white hover:bg-neutral-100 flex items-center justify-center text-sm font-bold text-neutral-900 shadow-md hover:shadow-lg transition-all duration-300">→</button>
                </div>
              </div>
            );
          })}

          {/* Корти Зард */}
          <div className="bg-gradient-to-br from-[#fefe03] to-[#ffed4e] rounded-[32px] p-8 flex flex-col justify-between min-h-[340px] shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 group">
            <div>
              <h3 className="text-[28px] font-extrabold text-neutral-900 leading-[1.3] max-w-[220px] mt-2">Crafting Your Perfect Travel Experience</h3>
            </div>
            <button className="bg-neutral-950 text-white rounded-full p-3 pl-6 pr-4 flex items-center justify-between w-full mt-8 hover:bg-neutral-800 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:translate-x-1">
              <span className="text-[13px] font-bold">Browse all destinations</span>
              <div className="w-8 h-8 rounded-full bg-white text-neutral-950 flex items-center justify-center text-xs font-black">→</div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
