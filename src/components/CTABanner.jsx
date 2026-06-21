import React from 'react';

const CTABanner = () => {
  return (
    <section id="cta" className="px-6 md:px-12 py-20 relative overflow-hidden">
      <div className="bg-primary-container text-on-primary-container p-12 md:p-20 rounded-[2.5rem] text-center shadow-2xl overflow-hidden relative max-w-5xl mx-auto reveal-on-scroll">
        {/* Radial Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
        
        <h2 className="font-plus text-3xl md:text-5xl font-bold mb-6 relative z-10 tracking-tight leading-tight">
          Ready to Automate Your Sales Pipeline?
        </h2>
        
        <p className="font-body-md mb-10 opacity-90 relative z-10 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Join 500+ companies scaling conversion rates and scheduling meetings 24/7 with NexaSell AI.
        </p>
        
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent('open-chat-demo'))}
          className="bg-surface text-primary px-10 py-4.5 rounded-xl font-label-md glow-button relative z-10 font-bold hover:scale-105 transition-transform duration-300"
        >
          Book a Free Demo
        </button>
      </div>
    </section>
  );
};

export default CTABanner;
