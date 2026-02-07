import React from 'react';
import { medBanners } from '../data/mockData';

const MedBanner = () => {
  return (
    <section className="container mx-auto px-4 py-8 bg-gray-50">
      <h2 className="text-xl font-bold mb-6 text-gray-800">Destaques da Semana</h2>
      <div className="flex flex-col gap-6">
        {medBanners.map((banner) => (
          <a 
            key={banner.id} 
            href={banner.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
          >
            {/* The partner sends a photo in the size of the card */}
            <div className="w-full h-40 md:h-56 relative">
                <img 
                    src={banner.image} 
                    alt={banner.brand} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default MedBanner;
