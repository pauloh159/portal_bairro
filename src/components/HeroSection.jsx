import React, { useState, useEffect } from 'react';
import { fullBanners } from '../data/mockData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroSection = () => {
  const [sortedBanners, setSortedBanners] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // Rotation logic: change order every 10 days
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysSinceEpoch = Math.floor(Date.now() / msPerDay);
    const rotationIndex = Math.floor(daysSinceEpoch / 10);
    
    // Create a copy to sort
    const rotated = [...fullBanners];
    const shift = rotationIndex % rotated.length;
    
    // Rotate array
    for (let i = 0; i < shift; i++) {
      rotated.push(rotated.shift());
    }
    
    setSortedBanners(rotated);
  }, []);

  // Auto-advance slides
  useEffect(() => {
    if (sortedBanners.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sortedBanners.length);
    }, 5000); // 5 seconds per slide
    
    return () => clearInterval(timer);
  }, [sortedBanners.length]);

  if (sortedBanners.length === 0) return null;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sortedBanners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sortedBanners.length) % sortedBanners.length);
  };

  return (
    <section className="container mx-auto px-4 py-6">
      <div className="relative rounded-xl overflow-hidden shadow-lg h-64 md:h-[400px] group bg-gray-100">
        {/* Slides */}
        <div 
            className="flex transition-transform duration-500 ease-out h-full"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {sortedBanners.map((banner) => (
            <div key={banner.id} className="w-full h-full flex-shrink-0 relative">
               <a href={banner.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                 <img 
                   src={banner.image} 
                   alt={banner.title} 
                   className="w-full h-full object-cover"
                 />
               </a>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100 z-10"
        >
            <ChevronLeft size={24} />
        </button>
        <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100 z-10"
        >
            <ChevronRight size={24} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {sortedBanners.map((_, idx) => (
                <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                        currentSlide === idx ? 'bg-white w-6' : 'bg-white/50'
                    }`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
