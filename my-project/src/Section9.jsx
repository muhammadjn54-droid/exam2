import React, { useState, useRef } from "react";

// Рӯйхати элементҳо ҳамроҳ бо акс (poster) ва видео (src)
const galleryItems = [
  { 
    id: 1, 
    type: "large", 
    src: "Bald_man_in_Tajik_outfit_202606092228.mp4", 
    poster: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop", // Акси соҳил
    alt: "Pool view" 
  },
  { 
    id: 2, 
    type: "small", 
    src: "Bald_man_in_Tajik_outfit_202606092228.mp4", 
    poster: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=500&auto=format&fit=crop", // Акси уқёнус
    alt: "Ocean waves" 
  },
  { 
    id: 3, 
    type: "small", 
    src: "Bald_man_in_Tajik_outfit_202606092228.mp4", 
    poster: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&auto=format&fit=crop", // Кемпинг
    alt: "Night camping" 
  },
  { 
    id: 4, 
    type: "small", 
    src: "Bald_man_in_Tajik_outfit_202606092228.mp4", 
    poster: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?w=500&auto=format&fit=crop", // Аквапарк
    alt: "Waterpark" 
  },
  { 
    id: 5, 
    type: "small", 
    src: "Bald_man_in_Tajik_outfit_202606092228.mp4", 
    poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&auto=format&fit=crop", // Кӯҳҳо
    alt: "Hikers on mountain" 
  },
];

// Компоненти хурд барои идоракунии ҳар як видео алоҳида
function VideoCard({ item, cardClass, heightClass }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div 
      className={`relative w-full ${heightClass} rounded-[28px] overflow-hidden group cursor-pointer shadow-lg`}
      onClick={handlePlay}
    >
      {/* Элементи Видео */}
      <video 
        ref={videoRef}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        poster={item.poster} // Ин акс то зер кардани тугма нишон дода мешавад
        controls={isPlaying} // Танҳо вақте ки видео монда шуд, тугмаҳои идоракунӣ пайдо мешаванд
      >
        <source src={item.src} type="video/mp4" />
      </video>

      {/* Тугмаи PLAY (Агар видео иҷро нашуда бошад, нишон дода мешавад) */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors duration-300">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Section9() {
  return (
    <section className="bg-[#050505] text-white py-20 px-6 relative overflow-hidden font-sans">
      
      {/* Заминаи мавҷдор */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 800" fill="none">
          <path d="M0,200 C300,100 600,300 900,150 C1200,50 1350,250 1440,200" stroke="white" strokeWidth="2" />
          <path d="M0,400 C400,250 500,500 900,350 C1200,250 1300,450 1440,400" stroke="white" strokeWidth="2" />
          <path d="M0,600 C200,500 600,700 1000,550 C1300,450 1380,650 1440,600" stroke="white" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Сарлавҳа */}
        <div className="text-center mb-14 flex flex-col items-center">
          <span className="bg-[#EFFF00] text-black px-4 py-1.5 rounded-full font-bold text-xs inline-block tracking-wider uppercase">
            Video Gallery
          </span>
          <h2 className="text-3xl md:text-5xl font-black mt-4 max-w-2xl leading-tight text-white tracking-tight">
            Journey to the Most Beautiful Places on Earth
          </h2>
        </div>

        {/* Шабакаи Аксҳо/Видеоҳо */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* Сутуни 1: Видеои калони чап */}
          <div className="lg:col-span-5 h-[350px] md:h-[500px]">
            {galleryItems.filter(item => item.type === "large").map((item) => (
              <VideoCard key={item.id} item={item} heightClass="h-full" />
            ))}
          </div>

          {/* Сутуни 2: Ду видеои миёна */}
          <div className="lg:col-span-3 flex flex-col gap-6 h-[500px] justify-between">
            {galleryItems.filter((_, idx) => idx === 1 || idx === 2).map((item) => (
              <VideoCard key={item.id} item={item} heightClass="h-[47%]" />
            ))}
          </div>

          {/* Сутуни 3: Ду видеои рост */}
          <div className="lg:col-span-4 flex flex-col gap-6 h-[500px] justify-between">
            {galleryItems.filter((_, idx) => idx === 3 || idx === 4).map((item) => (
              <VideoCard key={item.id} item={item} heightClass="h-[47%]" />
            ))}
          </div>

        </div>

        {/* Тугмаи Load More */}
        <div className="text-center mt-14">
          <button className="bg-[#EFFF00] text-black font-bold text-sm py-3.5 px-7 rounded-full hover:bg-[#d6e600] transition-all duration-300 flex items-center gap-2 mx-auto shadow-md">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/>
              <circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/>
              <circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>
            </svg>
            Load More Tours
          </button>
        </div>

      </div>
    </section>
  );
}