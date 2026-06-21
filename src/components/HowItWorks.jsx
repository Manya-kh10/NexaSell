import React from 'react';

const steps = [
  {
    num: 1,
    title: 'Connect Tools',
    desc: 'Integrate your CRM, WhatsApp, and Website in minutes.',
  },
  {
    num: 2,
    title: 'AI Captures',
    desc: 'Our AI engages visitors instantly, 24 hours a day.',
  },
  {
    num: 3,
    title: 'Auto Follow-Ups',
    desc: 'Nurture leads through tailored messaging sequences.',
  },
  {
    num: 4,
    title: 'Close Deal',
    desc: 'Hand off high-intent ready-to-buy leads to your team.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="px-6 md:px-12 py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto">
        <p className="font-label-sm text-center text-primary uppercase tracking-[0.2em] mb-3 font-bold text-xs reveal-on-scroll">
          Process
        </p>
        <h2 className="font-plus text-center mb-20 text-on-surface font-bold text-3xl md:text-4xl tracking-tight reveal-on-scroll delay-100">
          The Path to Automation
        </h2>
        
        <div className="relative max-w-lg md:max-w-6xl mx-auto">
          {/* Connector Line */}
          {/* Mobile Vertical Connector */}
          <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-outline-variant/30 md:hidden"></div>
          {/* Desktop Horizontal Connector */}
          <div className="absolute left-[8%] right-[8%] top-6 h-0.5 bg-outline-variant/30 hidden md:block"></div>
          
          <div className="flex flex-col md:flex-row gap-12 md:gap-6">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className={`flex md:flex-col items-start md:items-center gap-6 relative z-10 md:flex-1 text-left md:text-center reveal-on-scroll delay-${idx * 150}`}
              >
                <div className="w-12 h-12 shrink-0 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-lg border-[3px] border-background shadow-[0_0_15px_rgba(61,90,108,0.2)] hover:scale-110 transition-transform duration-300">
                  {step.num}
                </div>
                <div className="md:pt-2">
                  <h4 className="font-plus text-on-surface font-semibold text-lg mb-2 tracking-tight">
                    {step.title}
                  </h4>
                  <p className="font-body-sm text-on-surface-variant text-sm leading-relaxed max-w-xs md:mx-auto">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
