import React, { useState, useEffect } from 'react';

const LogoIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'analyzer', name: 'Analyzer' },
    { id: 'about', name: 'About' },
    { id: 'features', name: 'Features' },
    { id: 'contact', name: 'Contact' },
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-light-navy/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between h-20">
        <div 
          className="flex items-center space-x-3 text-brand-cyan cursor-pointer group"
          onClick={() => handleScrollTo('home')}
        >
          <div className="group-hover:rotate-[-10deg] transition-transform duration-300">
            <LogoIcon />
          </div>
          <span className="text-2xl font-bold tracking-wider group-hover:text-white transition-colors duration-300">SkyPatrol</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <button
              key={link.id}
              onClick={() => handleScrollTo(link.id)}
              className="text-slate-light hover:text-brand-cyan transition-all duration-300 font-medium transform hover:-translate-y-0.5"
            >
              <span className="text-brand-cyan mr-1">0{index + 1}.</span> {link.name}
            </button>
          ))}
        </nav>
        {/* Mobile menu could be added here */}
      </div>
    </header>
  );
};

export default Header;