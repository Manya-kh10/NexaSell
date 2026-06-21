import React from 'react';

const servicesData = [
  {
    icon: 'forum',
    title: 'AI Chatbot',
    desc: '24/7 intelligent engagement that handles objections and captures intent instantly.',
  },
  {
    icon: 'chat',
    title: 'WhatsApp Automation',
    desc: 'Reach customers where they are with automated sequences and broadcast tools.',
  },
  {
    icon: 'verified_user',
    title: 'Lead Qualification',
    desc: 'Smart filtering that ensures your sales team only spends time on high-intent prospects.',
  },
  {
    icon: 'calendar_month',
    title: 'Appointment Booking',
    desc: 'Syncs with your calendar to book demos directly from chat conversations.',
  },
  {
    icon: 'sync',
    title: 'Follow-Ups',
    desc: 'Automated multi-channel re-engagement that never lets a lead go cold.',
  },
  {
    icon: 'monitoring',
    title: 'ROI Estimator',
    desc: 'Real-time tracking of revenue generated through automated sales funnels.',
  },
];

const Services = () => {
  return (
    <section id="services" className="px-6 md:px-12 py-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="font-label-sm text-center text-primary uppercase tracking-[0.2em] mb-3 font-bold text-xs reveal-on-scroll">
          Features
        </p>
        <h2 className="font-plus text-center mb-16 text-on-surface font-bold text-3xl md:text-4xl tracking-tight reveal-on-scroll delay-100">
          Intelligent Sales Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((svc, idx) => (
            <div 
              key={idx} 
              className={`glass-card p-8 rounded-2xl flex flex-col gap-5 group border border-outline-variant/30 hover:border-primary/30 hover:bg-surface-variant/30 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(61,90,108,0.15)] transition-all duration-300 reveal-on-scroll delay-${(idx % 3) * 100}`}
            >
              <div className="w-12 h-12 rounded-xl bg-primary-container/20 border border-primary/20 flex items-center justify-center text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                <span className="material-symbols-outlined text-2xl" data-icon={svc.icon}>{svc.icon}</span>
              </div>
              <div>
                <h3 className="font-plus mb-2 text-on-surface font-semibold text-lg tracking-tight group-hover:text-primary transition-colors duration-300">
                  {svc.title}
                </h3>
                <p className="font-body-sm text-on-surface-variant text-sm leading-relaxed">
                  {svc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
