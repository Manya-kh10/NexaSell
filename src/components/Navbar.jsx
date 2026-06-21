import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'services', label: 'Services' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'industries', label: 'Industries' },
    { id: 'roi-calculator', label: 'ROI Calculator' },
    { id: 'testimonials', label: 'Testimonials' },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-md border-b border-outline-variant/10 flex justify-between items-center px-6 md:px-12 h-16">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group z-[51]" 
          onClick={(e) => handleScroll(e, 'hero')}
        >
          <span className="material-symbols-outlined text-primary group-hover:rotate-12 transition-transform duration-300" data-icon="bolt">bolt</span>
          <span className="font-plus text-lg md:text-xl font-bold text-primary group-hover:text-primary-fixed transition-colors duration-300">NexaSell AI</span>
        </div>
   
        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              onClick={(e) => handleScroll(e, link.id)} 
              className="relative pb-1 text-on-surface-variant hover:text-primary font-medium text-sm transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </div>
   
        {/* Right Actions */}
        <div className="flex items-center gap-4 z-[51]">
          {/* Demo Button - Hidden on very small screens, visible on tablet and desktop */}
          <button 
            onClick={() => {
              setIsOpen(false);
              window.dispatchEvent(new CustomEvent('open-chat-demo'));
            }}
            className="hidden sm:inline-block bg-primary-container text-on-primary-container font-label-md text-label-md px-4 py-2 rounded-lg glow-button font-bold transition-all duration-300 hover:scale-105"
          >
            Book a Demo
          </button>

          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-surface-variant/40 border border-outline-variant/10 text-on-surface hover:text-primary transition-colors duration-300 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {isOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Fullscreen Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col justify-center items-center gap-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8 text-center">
          {navLinks.map((link, idx) => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              onClick={(e) => handleScroll(e, link.id)} 
              style={{ transitionDelay: `${idx * 60}ms` }}
              className={`font-plus text-2xl font-bold text-on-surface hover:text-primary transition-all duration-300 transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {link.label}
            </a>
          ))}
          
          {/* Mobile-only CTA */}
          <button 
            onClick={() => {
              setIsOpen(false);
              window.dispatchEvent(new CustomEvent('open-chat-demo'));
            }}
            style={{ transitionDelay: `${navLinks.length * 60}ms` }}
            className={`mt-4 sm:hidden bg-primary-container text-on-primary-container font-label-md text-base px-8 py-3.5 rounded-xl font-bold glow-button shadow-lg shadow-primary-container/20 transition-all duration-300 transform ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            Book a Demo
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
