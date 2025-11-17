import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import ImageAnalyzer from './components/ImageAnalyzer';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="text-slate-light font-sans antialiased">
      <Header />
      <main className="container mx-auto px-6 md:px-12 lg:px-24">
        <div id="home">
          <Hero />
        </div>
        <div id="analyzer">
          <ImageAnalyzer />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="features">
          <Features />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;