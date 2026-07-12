import React from 'react';

export const CopyrightBar: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 py-8 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-brand-dark/50 dark:text-brand-light/50 font-sans transition-colors duration-300">
      <span>© {currentYear} Vigneshwaran M. All rights reserved.</span>
      <span>Dindigul, Tamil Nadu, India</span>
    </div>
  );
};
