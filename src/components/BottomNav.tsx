import React from 'react';
import { Button } from './Button';
import { Sun, Moon } from 'lucide-react';

interface BottomNavProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-md border border-slate-200/50 dark:border-white/10 rounded-full px-6 py-2.5 flex items-center gap-6 shadow-[0_4px_30px_rgba(0,0,0,0.08)] transition-colors duration-300">
      {/* V Logo */}
      <span className="font-serif text-2xl font-semibold text-brand-dark dark:text-brand-light select-none">
        V
      </span>

      {/* Vertical divider */}
      <div className="h-5 w-[1px] bg-slate-200 dark:bg-white/10" />

      {/* Dark/Light mode toggle */}
      <button
        onClick={toggleDarkMode}
        className="text-brand-dark dark:text-brand-light hover:opacity-80 transition-opacity flex items-center justify-center p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? (
          <Sun className="w-5 h-5 text-amber-400" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </button>

      {/* Vertical divider */}
      <div className="h-5 w-[1px] bg-slate-200 dark:bg-white/10" />

      {/* Action Button */}
      <a href="mailto:mvigneshwaran504@gmail.com">
        <Button variant="primary" className="px-5 py-2 text-xs md:text-sm">
          Start a chat
        </Button>
      </a>
    </nav>
  );
};
