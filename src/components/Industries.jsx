import React from 'react';

const industryTags = [
  'Real Estate',
  'EdTech',
  'Healthcare',
  'E-commerce',
  'Finance',
  'SaaS',
];

const Industries = () => {
  return (
    <section id="industries" className="px-6 md:px-12 py-20 bg-surface-container/60 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-label-sm text-primary uppercase tracking-[0.2em] mb-4 font-bold text-xs reveal-on-scroll">
          Verticals
        </p>
        <h2 className="font-plus text-on-surface font-bold text-2xl md:text-3xl tracking-tight mb-10 reveal-on-scroll delay-100">
          Built for Every Industry
        </h2>
        
        <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
          {industryTags.map((tag, idx) => (
            <span 
              key={idx} 
              className={`px-6 py-3 rounded-full border border-outline-variant/40 bg-surface-variant/20 text-on-surface hover:text-primary hover:border-primary/30 hover:bg-primary-container/10 hover:shadow-[0_4px_15px_rgba(61,90,108,0.1)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-default text-sm font-medium tracking-wide reveal-on-scroll delay-${(idx % 4) * 100}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
