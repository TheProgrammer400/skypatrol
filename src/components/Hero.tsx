import React from 'react';

const Hero: React.FC = () => {
  const handleScrollToAnalyzer = () => {
    document.getElementById('analyzer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="min-h-screen flex items-center pt-20 animate-fade-in-up">
      <div className="max-w-3xl">
        <h1 className="text-brand-cyan text-lg font-medium mb-4">Welcome to SkyPatrol</h1>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-light">
          Precision Aerial Analysis.
        </h2>
        <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-dark mb-8">
          Powered by AI.
        </h3>
        <p className="text-lg max-w-xl mb-12">
          SkyPatrol leverages cutting-edge AI to instantly analyze aerial imagery.
          Upload an image of a construction site or building to automatically segment and identify rooftop areas with unparalleled accuracy.
        </p>
        <button
          onClick={handleScrollToAnalyzer}
          className="bg-transparent border border-brand-cyan text-brand-cyan font-medium py-3 px-8 rounded hover:bg-brand-cyan/10 transition-all duration-300 text-lg transform hover:-translate-y-1"
        >
          Analyze An Image
        </button>
      </div>
    </section>
  );
};

export default Hero;