import React from 'react';
import { Button } from './Button';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-[1200px] mx-auto px-6 py-16 mt-12 border-t border-slate-100 dark:border-white/5 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        {/* Left Side */}
        <div>
          <h4 className="font-serif text-3xl font-semibold text-brand-dark dark:text-brand-light mb-6 tracking-tight">
            Ready to build together?
          </h4>
          <a href="mailto:mvigneshwaran504@gmail.com">
            <Button variant="primary">
              Start a chat <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </a>
        </div>

        {/* Right Side Links */}
        <div className="flex gap-16 md:gap-24">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-brand-dark/40 dark:text-white/40 uppercase tracking-widest">
              Navigation
            </span>
            <a href="#hero" className="text-base text-brand-dark dark:text-brand-light hover:opacity-75 transition-opacity">
              Home
            </a>
            <a href="#projects" className="text-base text-brand-dark dark:text-brand-light hover:opacity-75 transition-opacity">
              Projects
            </a>
            <a href="/Vigneshwaran_M_Resume_UIUX.pdf" className="text-base text-brand-dark dark:text-brand-light hover:opacity-75 transition-opacity">
              Resume
            </a>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-brand-dark/40 dark:text-white/40 uppercase tracking-widest">
              Connect
            </span>
            <a 
              href="https://www.linkedin.com/in/vigneshwaran-m-a2ab5b3b9" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-base text-brand-dark dark:text-brand-light hover:opacity-75 transition-opacity"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/vigneshwaran07-M" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-base text-brand-dark dark:text-brand-light hover:opacity-75 transition-opacity"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
