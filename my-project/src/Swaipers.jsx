import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "./index.css";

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
];

export default function DestinationSlider() {
  return (
    <div className="slider-container relative group">
      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-next-custom",
          prevEl: ".swiper-prev-custom",
        }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          480: { slidesPerView: 2 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
        className="mySwiper"
      >
        {destinations.map((item) => (
          <SwiperSlide key={item.id} className="custom-slide">
            <div className="flex flex-col items-center text-center">
              <div className="w-full h-40 rounded-[28px] overflow-hidden mb-4 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-110 group">
                <img
                  src={item.img}
                  alt={item.title}
                  className="slide-image w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="slide-title text-base font-black text-neutral-900 hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              <p className="slide-subtitle text-sm text-neutral-500 font-semibold">
                {item.tours}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="swiper-prev-custom absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 flex items-center justify-center text-sm font-bold shadow-lg hover:shadow-xl hover:bg-neutral-50 transition-all z-10 border border-neutral-200">
        ←
      </button>
      <button className="swiper-next-custom absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 flex items-center justify-center text-sm font-bold shadow-lg hover:shadow-xl hover:bg-neutral-50 transition-all z-10 border border-neutral-200">
        →
      </button>
    </div>
  );
}
