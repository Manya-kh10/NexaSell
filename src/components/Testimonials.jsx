import React from 'react';

const testimonialsData = [
  {
    quote: '"NexaSell reduced our lead response time from 4 hours to 4 seconds. Our demo booking rate jumped 40% in the first month."',
    name: 'Sarah Chen',
    title: 'VP of Sales, CloudFlow',
    imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGVymvEXUkjRAqCE9T6vQqy6bh-31B42TuxXTEmLj8BW02cbQgEd-V2xi4H7RQobFoZ9kLFrUpJyvN7zr9QS6NoQZYyFL6I7o7iAUu6tBCJMcs6K_TDzlClWxD_fs0Nh-axJ7EJ_wydboLMa-NGv__bt_rIrDTKxE-cdVMggUutSPCwU3OquzERBiyQoK3jYIqjWiHwKOmkk35J5RiPoVrxNYakCQ6xDSfRwJaJDqSKpkPKlRN5OAAyf137w5KwJ8HLyuiZldcvqmx',
    altText: 'Sarah Chen - VP of Sales, CloudFlow',
  },
  {
    quote: '"The WhatsApp automation is a game changer for our real estate agents. We never miss an inquiry, even at 3 AM."',
    name: 'Jameson Reed',
    title: 'Founder, Reed Properties',
    imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJpmbdfV3Ij05JXlBjOmhNO1jyU3eHUw7Q9CLl2LbYK2BraXhgL-xb7ZEyvjaqXjUZhRCh6pvqISladkzCYPbM8UvvFgueJZyujxZU8tCWuO29y3wxJUfXn_-SdJM2H5vCjP5CdKJRm1kBT0HJXzgclNz8rc1tP0PbiUunS-vdiX-y9XvMc-OqI8Du25-kZJ6368nOfh348QfND_wAFErXvoRHF7K41q3WuCfYmz-l7C33yR-d6eJyvYBs__yX0N_k2olq8HcA1LaS',
    altText: 'Jameson Reed - Founder, Reed Properties',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="px-6 md:px-12 py-24 bg-[#071012] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="font-label-sm text-center text-primary uppercase tracking-[0.2em] mb-3 font-bold text-xs reveal-on-scroll">
          Success
        </p>
        <h2 className="font-plus text-center mb-16 text-on-surface font-bold text-3xl md:text-4xl tracking-tight reveal-on-scroll delay-100">
          Trusted by Sales Leaders
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonialsData.map((item, idx) => (
            <div 
              key={idx} 
              className={`glass-card p-8 md:p-10 rounded-3xl border border-outline-variant/30 hover:border-primary/20 hover:bg-surface-variant/20 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(61,90,108,0.1)] transition-all duration-300 flex flex-col justify-between reveal-on-scroll delay-${idx * 150}`}
            >
              <p className="font-plus italic mb-8 text-on-surface text-base md:text-lg leading-relaxed tracking-tight">
                {item.quote}
              </p>
              <div className="flex items-center gap-4">
                <img 
                  className="w-12 h-12 rounded-full border-2 border-primary/20 object-cover" 
                  src={item.imgUrl} 
                  alt={item.altText} 
                />
                <div>
                  <p className="font-plus text-on-surface font-semibold text-sm tracking-tight">{item.name}</p>
                  <p className="font-body-sm text-on-surface-variant text-xs">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
