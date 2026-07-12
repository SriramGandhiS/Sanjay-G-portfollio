import { useState, useEffect } from 'react';
import { useInViewAnimation } from './hooks/useInViewAnimation';
import { Button } from './components/Button';
import { ExperienceSkillsSection } from './components/ExperienceSkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { WhoAmI } from './components/WhoAmI';
import { Mail, ArrowRight } from 'lucide-react';

const TEXT_MARQUEE_PHRASES = [
  "UI/UX DEVELOPER",
  "COMPUTER SCIENCE ENGINEER",
  "JAVA INTERN",
  "PROBLEM SOLVER",
  "REACT FRONTEND DEVELOPER",
  "RESPONSIVE DESIGN",
  "NATIONAL HACKATHON PARTICIPANT"
];

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const heroAnim = useInViewAnimation(0.05);
  const marqueeAnim = useInViewAnimation(0.05);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Duplicate marquee phrases multiple times to fill screen width
  const marqueeItems = [
    ...TEXT_MARQUEE_PHRASES,
    ...TEXT_MARQUEE_PHRASES,
    ...TEXT_MARQUEE_PHRASES,
    ...TEXT_MARQUEE_PHRASES
  ];

  return (
    <div id="hero" className="w-full min-h-screen bg-white dark:bg-black transition-colors duration-300 relative font-sans overflow-x-hidden">
      
      {/* Dynamic Ambient Glow behind the gliding name */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-purple-500/10 dark:bg-fuchsia-500/15 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none animate-pulse-glow z-0"></div>

      {/* 1. HERO SECTION */}
      <section 
        ref={heroAnim.ref}
        className={`w-full flex flex-col items-center text-center pt-16 md:pt-24 pb-8 relative z-10 opacity-0 ${
          heroAnim.isInView ? 'animate-fade-in-up' : ''
        }`}
      >
        {/* Name Header (Falls from top on page load) */}
        <div className="w-full select-none mb-6 relative px-6">
          <h1 
            className="font-sans text-[32px] sm:text-[44px] md:text-[56px] lg:text-[68px] font-black uppercase tracking-tight text-brand-dark dark:text-white leading-none animate-fall-down cursor-default"
            style={{ animationDelay: '0.1s' }}
          >
            HI, I AM VIGNESHWARAN M
          </h1>
        </div>

        <div className="max-w-[440px] px-6 w-full flex flex-col items-center">
          {/* Main Heading */}
          <h2 
            className="font-sans text-[28px] md:text-[34px] lg:text-[38px] leading-[1.1] font-semibold text-brand-dark-sec dark:text-white tracking-tight whitespace-nowrap mb-6"
            style={{ animationDelay: '0.3s' }}
          >
            Build the <span className="font-serif italic font-normal text-blue-500 dark:text-blue-400">next wave</span>,<br />
            the <span className="font-serif italic font-normal text-purple-500 dark:text-purple-400">bold way.</span>
          </h2>

          {/* Description Paragraphs */}
          <div 
            className="flex flex-col gap-6 text-sm md:text-base text-brand-dark/95 dark:text-brand-light-sec/90 leading-relaxed text-justify md:text-center mt-2"
            style={{ animationDelay: '0.4s' }}
          >
            <p>
              I am a Computer Science Engineering student at PSNA College, specializing in crafting responsive, pixel-perfect user interfaces and user-centered design systems.
            </p>
            <p>
              I bridge the gap between design theory and clean codebase engineering, combining internship experience at CodeAlpha with strong DSA problem-solving.
            </p>
            <p className="font-semibold text-brand-dark dark:text-white flex items-center justify-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping inline-block"></span> Available for frontend & UI/UX roles.
            </p>
          </div>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-8 w-full sm:w-auto"
            style={{ animationDelay: '0.5s' }}
          >
            <a href="mailto:mvigneshwaran504@gmail.com" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" /> Start a chat
              </Button>
            </a>
            <a href="#projects" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
                View projects <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* 2. INFINITE MARQUEE (Styled glassmorphic text bar) */}
      <div 
        ref={marqueeAnim.ref}
        className={`w-full overflow-hidden mt-16 md:mt-20 mb-8 border-y border-white/20 dark:border-white/10 bg-white/40 dark:bg-white/10 backdrop-blur-2xl py-4 select-none opacity-0 shadow-lg shadow-black/5 dark:shadow-none transition-opacity duration-1000 ${
          marqueeAnim.isInView ? 'opacity-100' : ''
        }`}
      >
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {marqueeItems.map((phrase, idx) => (
            <div 
              key={idx} 
              className="inline-flex items-center text-slate-800 dark:text-slate-200 font-sans font-extrabold text-sm md:text-base tracking-widest mx-6 uppercase"
            >
              <span>{phrase}</span>
              <span className="mx-6 text-fuchsia-500 dark:text-fuchsia-400 font-black">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. WHO AM I SECTION */}
      <WhoAmI />

      {/* 4. EXPERIENCE & SKILLS SECTION */}
      <ExperienceSkillsSection />

      {/* 5. PROJECTS SECTION */}
      <ProjectsSection />

      {/* 6. PARTNER SECTION */}
      <PartnerSection />

      {/* 7. FOOTER */}
      <Footer />

      {/* 8. COPYRIGHT BAR */}
      <CopyrightBar />

      {/* 9. FIXED BOTTOM NAV */}
      <BottomNav isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

    </div>
  );
}

export default App;
