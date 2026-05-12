import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/hero.png')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-start text-white">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
            Connecting Africa to the <span className="text-red-500">World Market</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
            EximAfrica Trade Platform provides a comprehensive digital ecosystem for importers, exporters, and trade financiers across the continent.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg">
              Explore Products
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded font-bold transition-all transform hover:scale-105 active:scale-95">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
