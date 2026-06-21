import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Industries from './components/Industries';
import ROICalculator from './components/ROICalculator';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import ChatWidget from './components/chatbot/ChatWidget';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-surface select-none">
      {/* 1. Header Navigation */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="pt-16">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Services Grid Section */}
        <Services />

        {/* 4. How It Works Section */}
        <HowItWorks />

        {/* 5. Industries Covered Section */}
        <Industries />

        {/* 6. Functional ROI Calculator Section */}
        <ROICalculator />

        {/* 7. Customer Testimonials Section */}
        <Testimonials />

        {/* 8. Call to Action Banner Section */}
        <CTABanner />
      </main>

      {/* 9. Footer Section */}
      <Footer />

      {/* Persistent Floating Chatbot Widget */}
      <ChatWidget />
    </div>
  );
}

export default App;