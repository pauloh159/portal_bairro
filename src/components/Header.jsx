import React from 'react';
import { Search } from 'lucide-react';

const Header = () => {
  const scrollToCompanyList = () => {
    const element = document.getElementById('company-list');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-purple-800 text-white">
      {/* Top Bar */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8 flex-1">
          <div className="text-2xl font-bold whitespace-nowrap">PORTAL DO BAIRRO</div>
          
          <div className="relative flex-1 max-w-2xl hidden md:block">
            <input
              type="text"
              placeholder="Pesquisar loja ou produto"
              className="w-full py-2 px-4 rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            <Search className="absolute right-3 top-2.5 text-gray-500 w-5 h-5" />
          </div>
        </div>

        <div className="flex items-center gap-6 ml-4">
          <button 
            onClick={scrollToCompanyList}
            className="bg-white text-purple-800 px-4 py-2 rounded font-bold hover:bg-gray-100 transition-colors text-sm whitespace-nowrap"
          >
            Ver Todas as Lojas
          </button>
        </div>
      </div>
      
      {/* Mobile Search (visible only on mobile) */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Pesquisar..."
            className="w-full py-2 px-4 rounded text-gray-800"
          />
          <Search className="absolute right-3 top-2.5 text-gray-500 w-5 h-5" />
        </div>
      </div>
    </header>
  );
};

export default Header;
