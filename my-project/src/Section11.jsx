import React from 'react';
import man from "./assets/image.png"
import Users from './CustomSwiper';

const blogPosts = [
  {
    id: 1,
    tag: 'Cultural',
    title: 'Ultimate Travel Planning Guide: 10 Tips for a Seamless Journey',
    date: '18 Sep 2024',
    readTime: '6 mins',
    comments: '38 comments',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500',
    author: 'Jimmy Dave'
  },
  {
    id: 2,
    tag: 'Travel',
    title: 'Top 10 Travel Hacks for Budget-Conscious Adventurers',
    date: '18 Sep 2024',
    readTime: '6 mins',
    comments: '38 comments',
    img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500',
    author: 'Jimmy Dave'
  },
  {
    id: 3,
    tag: 'Discovery',
    title: 'Discovering Hidden Gems: 10 Off-the-Beaten-Path Travel Tips',
    date: '18 Sep 2024',
    readTime: '6 mins',
    comments: '38 comments',
    img: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=500',
    author: 'Jimmy Dave'
  }
];

export default function Section11() {
  return (
    <div className="w-full bg-gradient-to-b from-white to-neutral-50 font-sans text-neutral-900 select-none">
   
      <section className="max-w-7xl mx-auto px-4 py-20">
        
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <h2 className="text-5xl md:text-5xl font-black tracking-tight text-neutral-900 mb-2">
              📰 News, Tips & Guides
            </h2>
            <p className="text-base text-neutral-600 font-medium">
              Favorite destinations based on customer reviews
            </p>
          </div>
          <button className="bg-gradient-to-r from-neutral-950 to-neutral-800 text-white font-black text-sm py-3.5 px-7 rounded-full flex items-center gap-2 w-fit hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg">
            View More <span>→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <div key={post.id} className="border-2 border-neutral-200 rounded-[28px] overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
              
              <div className="relative h-64 w-full overflow-hidden bg-neutral-100">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="absolute top-4 left-4 bg-gradient-to-r from-neutral-900 to-neutral-800 text-white px-4 py-2 rounded-full text-xs font-black shadow-md">
                  {post.tag}
                </span>
                <button className="absolute top-4 right-4 bg-white text-neutral-900 w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-red-500 hover:text-white transition-all duration-300 cursor-pointer font-black">
                  ♡
                </button>
              </div>

              <div className="p-7">
                <div className="flex items-center gap-3 text-xs text-neutral-600 font-bold mb-4 flex-wrap uppercase tracking-wide">
                  <span className="flex items-center gap-1">📅 {post.date}</span>
                  <span className="flex items-center gap-1">⏱️ {post.readTime}</span>
                  <span className="flex items-center gap-1">💬 {post.comments}</span>
                </div>

                <h3 className="text-lg font-black text-neutral-900 leading-snug mb-6 line-clamp-2 min-h-[56px]">
                  {post.title}
                </h3>

                <div className="flex items-center justify-between border-t-2 border-neutral-200 pt-5">
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" 
                      alt="Avatar" 
                      className="w-10 h-10 rounded-full object-cover border-2 border-neutral-200"
                    />
                    <span className="text-sm font-black text-neutral-800">{post.author}</span>
                  </div>
                  <button className="bg-neutral-100 text-neutral-900 hover:bg-neutral-950 hover:text-white rounded-full font-black text-xs px-5 py-2.5 transition-all duration-300 cursor-pointer">
                    Read
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      <Users/>

      <div className="border-t-2 border-neutral-200" />

   
      <footer className="w-full bg-white pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
            
            <div className="md:col-span-4 flex flex-col gap-5">
              <div className="flex items-center gap-3 text-3xl font-black tracking-tight">
                <span>🌴</span> <span className="text-neutral-950">Travila</span>
              </div>
              <div className="flex flex-col gap-4 text-sm text-neutral-600 font-semibold leading-relaxed">
                <div className="flex gap-3 items-start">📍 <span>4517 Washington Ave. Manchester, Kentucky 39495</span></div>
                <div className="flex gap-3 items-start">🕒 <span>Hours: 8:00 - 17:00, Mon - Sat</span></div>
                <div className="flex gap-3 items-start">✉️ <span>support@travila.com</span></div>
              </div>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-lg font-black text-neutral-950 mb-5">Services</h4>
              <div className="grid grid-cols-2 gap-y-4 gap-x-5 text-sm text-neutral-600 font-bold">
                <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Tour Guide</a>
                <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Ticket Booking</a>
                <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Tour Booking</a>
                <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Rental Services</a>
                <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Hotel Booking</a>
                <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Travel plane</a>
              </div>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-lg font-black text-neutral-950 mb-4">Subscribe For Newsletter</h4>
              <div className="flex items-center bg-white border-2 border-neutral-300 rounded-full p-1 pl-4 mb-3 focus-within:border-neutral-950 transition-colors duration-300">
                <span className="text-neutral-600 mr-3">✉️</span>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-transparent text-sm font-semibold outline-none text-neutral-900 placeholder-neutral-400"
                />
                <button className="bg-gradient-to-r from-neutral-950 to-neutral-800 text-white font-black text-xs py-3 px-6 rounded-full hover:shadow-lg transition-all duration-300 cursor-pointer">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-neutral-500 font-bold pl-3 uppercase tracking-wider">No ads. No trials. No commitments</p>
            </div>

          </div>

          <div className="border-t-2 border-neutral-200 my-8" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-between pb-8">
            
            <div>
              <h5 className="text-sm font-black text-neutral-950 mb-3 uppercase tracking-wide">Follow us</h5>
              <div className="flex gap-3">
                {['📸', '📘', '🐦', '📺'].map((icon, idx) => (
                  <button key={idx} className="w-11 h-11 rounded-full bg-gradient-to-r from-neutral-100 to-neutral-200 flex items-center justify-center text-lg hover:bg-neutral-950 hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-110 active:scale-95">
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:text-center flex items-center md:justify-center gap-3">
              <span className="text-2xl">📞</span>
              <div className="text-left">
                <span className="text-xs text-neutral-600 font-black block uppercase tracking-wider leading-none">Need help? Call us</span>
                <span className="text-2xl font-black text-neutral-950">1-800-222-8888</span>
              </div>
            </div>

            <div className="flex md:justify-end gap-2">
              {['PayPal', 'Stripe', 'MasterCard', 'Skrill'].map((brand, idx) => (
                <span key={idx} className="border-2 border-neutral-300 bg-white text-neutral-700 font-black text-xs px-3.5 py-1.5 rounded-lg hover:border-neutral-900 hover:text-neutral-900 transition-all duration-300">
                  {brand}
                </span>
              ))}
            </div>

          </div>

          <div className="border-t-2 border-neutral-200 my-6" />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-neutral-600 font-bold uppercase tracking-wider">
            <span>© 2026 Travila Inc. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Terms</a>
              <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Privacy policy</a>
              <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Legal notice</a>
              <a href="#" className="hover:text-neutral-950 transition-colors duration-300">Accessibility</a>
            </div>
          </div>

        </div>
      </footer>
      
      <img className='w-full' src={man} alt="Travel Experience" />
    </div>
  );
}
