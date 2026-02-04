
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductShowcase from './components/ProductShowcase';
import EventSection from './components/EventSection';
import Process from './components/Process';
import TastingCTA from './components/TastingCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'business' | 'events'>('business');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero onCtaClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} />
        
        {/* Toggle Selector for B2B vs Events */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-8">¿Cuál es tu objetivo?</h2>
            <div className="inline-flex p-1 bg-stone-100 rounded-full mb-12">
              <button 
                onClick={() => setActiveTab('business')}
                className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === 'business' ? 'bg-amber-800 text-white shadow-lg' : 'text-stone-600 hover:text-stone-900'}`}
              >
                Vender mi marca (B2B)
              </button>
              <button 
                onClick={() => setActiveTab('events')}
                className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === 'events' ? 'bg-amber-800 text-white shadow-lg' : 'text-stone-600 hover:text-stone-900'}`}
              >
                Eventos & Souvenirs
              </button>
            </div>
          </div>

          <div className="transition-opacity duration-500">
            {activeTab === 'business' ? (
              <Features />
            ) : (
              <EventSection />
            )}
          </div>
        </section>

        <section id="products">
          <ProductShowcase />
        </section>

        <Process />
        
        <TastingCTA />
        
        <FAQ />
      </main>
      <Footer />
      
      {/* Floating AI Assistant for Coffee Recommendations */}
      <Assistant />
    </div>
  );
};

export default App;
