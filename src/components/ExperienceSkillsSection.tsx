import React from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { Button } from './Button';
import { Briefcase, Code2 } from 'lucide-react';

export const ExperienceSkillsSection: React.FC = () => {
  const { ref, isInView } = useInViewAnimation(0.1);

  return (
    <section 
      ref={ref} 
      className={`w-full py-12 px-6 flex justify-center opacity-0 ${isInView ? 'animate-fade-in-up' : ''}`}
    >
      <div className="w-full md:max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 md:justify-end">
        {/* Card 1 (Dark): Skills & Expertise */}
        <div 
          className="bg-[#051A24] dark:bg-brand-dark-sec rounded-[40px] pl-10 pr-10 md:pr-20 pt-8 pb-10 flex flex-col justify-between text-[#F6FCFF] transition-all duration-300"
          style={{ animationDelay: '0.1s' }}
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Code2 className="w-6 h-6 text-brand-light-sec" />
              <h3 className="text-[22px] font-medium font-sans">Technical Expertise</h3>
            </div>
            
            <div className="flex flex-col gap-6 text-[#E0EBF0] font-sans text-sm md:text-base mb-8">
              <div>
                <p className="font-semibold text-white mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Frontend & Design
                </p>
                <p className="pl-3 leading-relaxed">HTML5, CSS3, JavaScript, React, TypeScript, Tailwind CSS, Responsive Design, Visual Hierarchy</p>
              </div>

              <div>
                <p className="font-semibold text-white mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Backend & Database
                </p>
                <p className="pl-3 leading-relaxed">Java, Spring Boot, Python, REST APIs, MySQL, MongoDB</p>
              </div>

              <div>
                <p className="font-semibold text-white mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Tools & Core CS
                </p>
                <p className="pl-3 leading-relaxed">Git, GitHub, VS Code, OOP, Data Structures, Algorithms</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a 
              href="https://github.com/vigneshwaran07-M" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto"
            >
              <Button variant="primary" className="w-full bg-[#112F3D] text-[#F6FCFF] hover:bg-[#183E50]">
                Explore GitHub
              </Button>
            </a>
          </div>
        </div>

        {/* Card 2 (Light): Experience & Education */}
        <div 
          className="bg-white dark:bg-brand-dark rounded-[40px] pl-10 pr-10 md:pr-20 pt-8 pb-10 flex flex-col justify-between text-brand-dark dark:text-brand-light shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-slate-100 dark:border-brand-muted/20 transition-all duration-300"
          style={{ animationDelay: '0.2s' }}
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-6 h-6 text-brand-dark dark:text-brand-light-sec" />
              <h3 className="text-[22px] font-medium font-sans">Experience & Education</h3>
            </div>
            
            <div className="flex flex-col gap-6 font-sans text-sm md:text-base mb-8">
              {/* Experience */}
              <div className="border-l-2 border-slate-200 dark:border-slate-800 pl-4 relative">
                <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-brand-dark dark:bg-brand-light"></span>
                <p className="font-semibold text-brand-dark dark:text-white">Java Developer Intern</p>
                <p className="text-xs text-brand-muted dark:text-brand-light-sec font-mono mb-1">CodeAlpha | 1 Month (Online)</p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs">
                  Gained practical backend and Java development knowledge, developing real-world applications to improve OOP skills.
                </p>
              </div>

              {/* Education */}
              <div className="border-l-2 border-slate-200 dark:border-slate-800 pl-4 relative">
                <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-brand-dark dark:bg-brand-light"></span>
                <p className="font-semibold text-brand-dark dark:text-white">B.E. Computer Science Engineering</p>
                <p className="text-xs text-brand-muted dark:text-brand-light-sec font-mono mb-1">PSNA College of Engineering | Sep 2023 - Sep 2027</p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs">
                  Currently in 4th Year. Maintaining a cumulative GPA of 7.5. Focused on UI/UX, responsive design, and algorithms.
                </p>
              </div>
            </div>
          </div>

          <div>
            <a href="/Vigneshwaran_M_Resume_UIUX.pdf" download="Vigneshwaran_M_Resume_UIUX.pdf">
              <Button variant="tertiary" className="w-full sm:w-auto">
                Download Resume
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
