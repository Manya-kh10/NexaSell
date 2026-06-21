import React from 'react';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative px-6 md:px-12 lg:px-20 py-20 lg:py-32 min-h-[90vh] flex items-center overflow-hidden bg-background"
    >
      {/* Repeating Tech Mesh Background */}
      <div className="absolute inset-0 bg-mesh-grid pointer-events-none"></div>

      {/* Blurred Decorative Ambient Orbs */}
      <div className="absolute top-1/4 -right-12 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-fade-in-blur"></div>
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none animate-fade-in-blur"></div>
      
      {/* 12-Column Responsive Layout Grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Typographic Value Statement (7 Columns) */}
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          
          {/* Creative Tag */}
          <div 
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary-container/20 text-[10px] md:text-xs text-primary font-bold tracking-[0.25em] uppercase animate-reveal-up"
            style={{ animationDelay: '100ms' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            NexaSell AI // Active Engine
          </div>

          {/* Architectural Headline */}
          <h1 
            className="font-plus text-4xl sm:text-5xl md:text-7xl lg:text-[4.75rem] font-bold text-on-surface leading-[1.05] tracking-tightest mb-6 animate-reveal-up"
            style={{ animationDelay: '250ms', textWrap: 'balance' }}
          >
            Automate Your Sales. <br className="hidden md:inline" />
            <span className="ai-gradient-text">Close More Deals.</span>
          </h1>

          {/* Intimate, Readable Subhead */}
          <p 
            className="font-body-lg text-on-surface-variant text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-xl animate-reveal-up"
            style={{ animationDelay: '400ms' }}
          >
            AI-powered chatbots, WhatsApp automation, and intelligent lead qualifying tools built for high-growth B2B teams.
          </p>

          {/* Staggered CTA buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 w-full max-w-md animate-reveal-up"
            style={{ animationDelay: '550ms' }}
          >
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-chat-general'))}
              className="flex-1 bg-primary-container text-on-primary-container font-semibold py-4 px-6 rounded-xl font-label-md glow-button text-center shadow-lg hover:shadow-primary-container/20 transition-all duration-200"
            >
              Get Started
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="flex-1 border border-outline-variant text-on-surface font-semibold py-4 px-6 rounded-xl font-label-md hover:bg-surface-variant/50 hover:border-primary/50 transition-all duration-200 text-center"
            >
              See How It Works
            </button>
          </div>
        </div>

        {/* Right Column: Layered 3D Chatbot Visual (5 Columns) */}
        <div className="lg:col-span-5 relative mt-12 lg:mt-0">
          <div 
            className="relative w-full max-w-md mx-auto lg:mx-0 animate-fade-in-blur"
            style={{ animationDelay: '700ms' }}
          >
            
            {/* Secondary Floating Card 1: Lead Status (Top-Right overlap) */}
            <div 
              className="absolute -top-6 -right-2 sm:-right-4 md:-right-8 bg-surface-container-high/90 backdrop-blur-md rounded-xl p-4 shadow-2xl z-20 border border-primary/20 flex items-center gap-3 animate-reveal-up transform rotate-2 hover:rotate-0 transition-all duration-300 scale-90 sm:scale-100"
              style={{ animationDelay: '950ms' }}
            >
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <span className="material-symbols-outlined text-sm font-bold" data-icon="check_circle">check_circle</span>
              </div>
              <div>
                <p className="text-[9px] text-on-surface-variant uppercase tracking-wider font-semibold">Lead Qualified</p>
                <p className="text-xs font-bold text-emerald-400">98% Intent Score</p>
              </div>
            </div>

            {/* Main Mockup Card: Chat Preview Frame */}
            <div className="w-full glass-card rounded-2xl p-6 shadow-2xl relative z-10 border border-outline-variant/30 transform hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-sm mb-md border-b border-outline-variant/20 pb-sm">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm" data-icon="smart_toy">smart_toy</span>
                </div>
                <div>
                  <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">AI Assistant</p>
                  <p className="font-label-md text-sm font-semibold">NexaSell Bot</p>
                </div>
              </div>
              
              <div className="space-y-md">
                <div className="bg-surface-variant/80 p-sm rounded-lg rounded-tl-none max-w-[85%]">
                  <p className="font-body-sm text-xs leading-relaxed text-on-surface">
                    Hello! I noticed you're looking at our pricing. Would you like a custom ROI report for your industry?
                  </p>
                </div>
                <div className="bg-primary-container/40 p-sm rounded-lg rounded-tr-none max-w-[80%] ml-auto text-right">
                  <p className="font-body-sm text-xs leading-relaxed text-on-primary-container">
                    Yes, please. We're in Real Estate.
                  </p>
                </div>
                <div className="bg-surface-variant/80 p-sm rounded-lg rounded-tl-none max-w-[90%]">
                  <p className="font-body-sm text-xs italic leading-relaxed text-primary">
                    Generating analysis... Done. Based on current trends, we can increase your lead conversion by 34%.
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary Floating Card 2: Performance metrics (Bottom-Left overlap) */}
            <div 
              className="absolute -bottom-6 -left-2 sm:-left-4 bg-surface-container-high/90 backdrop-blur-md rounded-xl p-4 shadow-2xl z-20 border border-secondary/20 flex items-center gap-3 animate-reveal-up transform -rotate-2 hover:rotate-0 transition-all duration-300 scale-90 sm:scale-100"
              style={{ animationDelay: '1100ms' }}
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-sm font-bold" data-icon="trending_up">trending_up</span>
              </div>
              <div>
                <p className="text-[9px] text-on-surface-variant uppercase tracking-wider font-semibold">Response Speed</p>
                <p className="text-xs font-bold text-primary">⚡ 4s Avg Response</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
