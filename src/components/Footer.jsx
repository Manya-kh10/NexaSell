import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant/10 flex flex-col items-center py-xl px-margin-mobile space-y-md">
      <div className="flex items-center gap-2 mb-md">
        <span className="material-symbols-outlined text-primary" data-icon="bolt">bolt</span>
        <span className="font-headline-md text-headline-md-mobile text-primary font-bold">NexaSell AI</span>
      </div>
      <p className="font-body-sm text-on-surface-variant max-w-xs text-center text-sm leading-relaxed">
        Empowering sales teams with intelligent AI automation and behavioral lead qualifying.
      </p>
      <div className="flex flex-wrap justify-center gap-lg py-md">
        <a className="text-on-surface-variant font-body-sm hover:text-primary transition-colors text-sm" href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="text-on-surface-variant font-body-sm hover:text-primary transition-colors text-sm" href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
        <a className="text-on-surface-variant font-body-sm hover:text-primary transition-colors text-sm" href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a className="text-on-surface-variant font-body-sm hover:text-primary transition-colors text-sm" href="#privacy">Privacy Policy</a>
      </div>
      <p className="font-body-sm text-on-surface-variant opacity-60 text-xs">
        &copy; {new Date().getFullYear()} NexaSell AI. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
