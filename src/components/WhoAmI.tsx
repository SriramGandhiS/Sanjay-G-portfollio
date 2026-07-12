import React from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const WhoAmI: React.FC = () => {
  const { ref, isInView } = useInViewAnimation(0.1);

  return (
    <section 
      id="who-am-i"
      ref={ref}
      className={`w-full py-16 px-6 max-w-6xl mx-auto opacity-0 transition-all duration-1000 ${
        isInView ? 'animate-fade-in-up' : ''
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
        
        {/* Left Column: Photo Card */}
        <div className="col-span-1 md:col-span-4 flex justify-center">
          <div className={`relative w-full max-w-[320px] rounded-[36px] overflow-hidden border border-fuchsia-500/20 dark:border-fuchsia-500/40 p-3 bg-slate-50 dark:bg-[#030d12]/50 shadow-[0_4px_30px_rgba(0,0,0,0.02)] dark:shadow-[0_0_30px_rgba(232,121,249,0.15)] transition-colors duration-300 opacity-0 ${
            isInView ? 'animate-roll-down' : ''
          }`}>
            <img 
              src="/vigneshwaran.png" 
              alt="Vigneshwaran M" 
              className="w-full h-auto rounded-[24px] object-cover filter contrast-[1.02]"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Column: Info & Stats */}
        <div className="col-span-1 md:col-span-8 flex flex-col justify-center">
          {/* Section Tag */}
          <span className="font-mono text-xs uppercase tracking-widest text-fuchsia-500 dark:text-fuchsia-400 font-semibold mb-3">
            — WHO AM I
          </span>

          {/* Name */}
          <h2 className="font-sans text-4xl md:text-5xl font-black tracking-tighter text-brand-dark dark:text-white uppercase mb-2">
            Vigneshwaran M
          </h2>

          {/* Subtitle Accent */}
          <p className="font-mono text-xs md:text-sm font-bold text-orange-500 dark:text-orange-400 uppercase tracking-wider mb-6 flex flex-wrap gap-x-2 gap-y-1">
            <span>UI/UX DEVELOPER</span>
            <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
            <span>FRONTEND ENGINEER</span>
            <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
            <span>4TH YEAR CSE</span>
          </p>

          {/* Bio Description */}
          <p className="text-sm md:text-base text-brand-dark/75 dark:text-slate-300 leading-relaxed mb-8 max-w-2xl">
            Computer Science undergraduate at PSNA College with practical experience building and deploying responsive, user-focused web applications. Proficient in styling user-centered interfaces using HTML, CSS, JavaScript, and React, combined with backend internship experience in Java development. Driven by crafting clean digital products that minimize friction and optimize visual hierarchy.
          </p>

          {/* Divider */}
          <div className="w-full h-[1px] bg-slate-200/60 dark:bg-white/10 mb-8" />

          {/* Metrics Rows */}
          <div className="grid grid-cols-2 gap-4 mb-8 max-w-sm">
            <div>
              <p className="text-2xl md:text-3xl font-mono font-black text-brand-dark dark:text-white">
                10<span className="text-fuchsia-500">+</span>
              </p>
              <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider mt-1">
                Projects built
              </p>
            </div>

            <div>
              <p className="text-2xl md:text-3xl font-mono font-black text-brand-dark dark:text-white">
                3<span className="text-fuchsia-500">+</span>
              </p>
              <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider mt-1">
                Certifications
              </p>
            </div>
          </div>

          {/* Contact Me Button */}
          <div>
            <a 
              href="mailto:mvigneshwaran504@gmail.com"
              className="inline-block px-7 py-3 rounded-full border border-fuchsia-500 text-slate-900 dark:text-white hover:bg-fuchsia-500/5 dark:hover:bg-fuchsia-500/10 font-mono text-[11px] font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(240,70,250,0.06)] active:scale-95"
            >
              Contact Me
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
