import React from "react";
import "./index.css";
import Button from "@mui/material/Button";
import image from "./assets/Container (1).png";

const cards = [
  { id: 1, price: "$48.25" },
  { id: 2, price: "$48.25" },
  { id: 3, price: "$48.25" },
  { id: 4, price: "$48.25" },
  { id: 5, price: "$48.25" },
  { id: 6, price: "$48.25" },
];

const colors = ["#FFE5CC", "#D4E6F1", "#D5F4E6", "#FCE4EC", "#FFF9C4", "#E0C3FC"];

export default function Card() {
  return (
    // Истифодаи CSS Grid барои мутобиқшавии осон дар телефон ва компютер
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 md:p-8">
      {cards.map((card, idx) => (
        <div
          key={card.id}
          className="rounded-[28px] p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group overflow-hidden flex flex-col justify-between w-full"
          style={{ backgroundColor: colors[idx % colors.length] }}
        >
          <div className="rounded-[20px] overflow-hidden mb-4 h-48 bg-neutral-200">
            <img 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              src={image} 
              alt="Destination" 
            />
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <h3 className="text-lg font-black text-neutral-900 mb-2">
              California Sunset/Twilight Boat Cruise
            </h3>
            <div>
              <div className="flex gap-2 text-sm text-neutral-600 font-semibold mb-3">
                <span>2 days 3 nights</span>
                <span className="text-neutral-400">|</span>
                <span>4-6 guest</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black text-neutral-900">{card.price}</h2>
                  <span className="text-xs text-neutral-600 font-semibold">/per person</span>
                </div>
                <Button 
                  sx={{
                    backgroundColor: '#ffffff',
                    color: '#000000',
                    fontWeight: 'bold',
                    fontSize: '12px',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    '&:hover': {
                      backgroundColor: '#f0f0f0',
                      transform: 'scale(1.05)',
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}