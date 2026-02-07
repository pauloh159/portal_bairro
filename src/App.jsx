import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MedBanner from './components/MedBanner';
import MiniBanner from './components/MiniBanner';
import CompanyList from './components/CompanyList';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Header />
      
      <main className="space-y-8 pb-16">
        <HeroSection />
        <MedBanner />
        <MiniBanner />
        <CompanyList />
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center gap-6">
          <div className="text-center">
            <h3 className="text-white text-xl font-bold mb-4">Portal do Bairro</h3>
            <p className="text-sm max-w-md mx-auto mb-6">
              Conectando você às melhores ofertas e serviços da sua região.
            </p>
            
            <a 
                href="#" 
                className="inline-block bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
                Anuncie sua marca
            </a>
          </div>
          
          <div className="w-full pt-8 border-t border-gray-800 text-center text-sm mt-4">
            <p>&copy; 2026 Portal do Bairro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
