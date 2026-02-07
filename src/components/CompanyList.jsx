import React, { useState } from 'react';
import { listCompanies } from '../data/mockData';
import { ChevronDown, ChevronUp } from 'lucide-react';

const CompanyList = () => {
  const [isOpen, setIsOpen] = useState(false);
  const visibleCompanies = isOpen ? listCompanies : listCompanies.slice(0, 12);

  return (
    <section id="company-list" className="container mx-auto px-4 py-12 border-t border-gray-200">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-gray-800">Lojas Populares e Autônomos</h2>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1 text-purple-600 hover:text-purple-800 font-medium text-sm"
        >
          {isOpen ? (
            <>Ver menos <ChevronUp className="w-4 h-4" /></>
          ) : (
            <>Ver todas as lojas <ChevronDown className="w-4 h-4" /></>
          )}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {visibleCompanies.map((company) => (
          <div key={company.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group h-full">
            {/* Logo Image */}
            <div className="w-20 h-20 mb-3 rounded-full overflow-hidden bg-gray-50 flex items-center justify-center border border-gray-100">
               {/* Using placeholder image as logo for now since mock data doesn't have logo property, 
                   or we can generate one. I'll use a placeholder service or the letter fallback if no image.
                   The user said "card will contain only the logo image". 
                   I will assume 'company.image' or similar might be added or I use a placeholder.
                   Current mock data has no logo image, so I'll generate a placeholder URL.
               */}
               <img 
                 src={`https://placehold.co/100x100/purple/white?text=${company.name.charAt(0)}`} 
                 alt={company.name} 
                 className="w-full h-full object-cover"
               />
            </div>
            
            <h3 className="font-bold text-gray-800 text-sm mb-3 min-h-[40px] flex items-center justify-center">
                {company.name}
            </h3>
            
            <div className="mt-auto w-full">
               <a 
                 href={company.link}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="block w-full bg-gray-900 text-white text-xs font-bold py-2 rounded hover:bg-gray-700 transition-colors"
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

export default CompanyList;
