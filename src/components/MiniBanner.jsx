import React, { useState, useRef } from 'react';
import { miniBanners } from '../data/mockData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MiniBanner = () => {
  const scrollRef = useRef(null);
  const scrollAmount = 300; 

  const scrollLeft = () => {
    if (scrollRef.current) {
        // Simple manual scroll
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      
      if (container.scrollLeft >= maxScrollLeft - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };
  
  const handleScrollLeftInfinite = () => {
      if (scrollRef.current) {
          const container = scrollRef.current;
          if (container.scrollLeft <= 10) {
              container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
          } else {
              container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
          }
      }
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Conheça Nossos Parceiros</h2>
        <div className="flex gap-2">
            <button 
                onClick={handleScrollLeftInfinite}
                className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                aria-label="Anterior"
            >
                <ChevronLeft size={20} />
            </button>
            <button 
                onClick={scrollRight}
                className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                aria-label="Próximo"
            >
                <ChevronRight size={20} />
            </button>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {miniBanners.map((banner, index) => (
          <div 
            key={`${banner.id}-${index}`} 
            className="min-w-[250px] md:min-w-[280px] bg-white border border-gray-100 rounded-lg p-4 flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-shadow flex-shrink-0 snap-start"
          >
            {/* Image from Partner */}
            <div className="w-full h-32 mb-4 flex items-center justify-center bg-gray-50 rounded overflow-hidden">
               <img src={banner.image} alt={banner.brand} className="w-full h-full object-cover" />
            </div>
            
            <div className="text-center w-full mb-4">
              <h3 className="font-bold text-gray-800 mb-1">{banner.brand}</h3>
            </div>
            
            <div className="w-full mt-auto">
                <a 
                    href={banner.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block w-full bg-purple-700 text-white text-sm font-bold py-2.5 rounded text-center hover:bg-purple-800 transition-colors"
                >
                    VISITAR
                </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MiniBanner;
