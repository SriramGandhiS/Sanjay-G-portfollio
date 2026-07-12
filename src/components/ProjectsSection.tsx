import React, { useState } from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { Search, ShoppingBag, BookOpen, User, Check, Brain, ShieldAlert, HeartPulse, Sparkles, Filter } from 'lucide-react';

interface ProjectItemProps {
  name: string;
  description: string;
  renderMockup: () => React.ReactNode;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ name, description, renderMockup }) => {
  const { ref, isInView } = useInViewAnimation(0.1);

  return (
    <div 
      ref={ref}
      className={`w-full flex flex-col gap-6 opacity-0 transition-all duration-700 ${
        isInView ? 'animate-fade-in-up' : ''
      }`}
    >
      {/* Text block offset left */}
      <div className="ml-4 md:ml-28">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-brand-dark dark:text-brand-light tracking-tight mb-2">
          {name}
        </h3>
        <p className="text-sm md:text-base text-brand-dark/70 dark:text-brand-light/70 leading-relaxed font-sans max-w-[600px]">
          {description}
        </p>
      </div>
      
      {/* Interactive Mockup below */}
      <div className="w-full overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] border border-slate-100 dark:border-brand-muted/10 bg-slate-50 dark:bg-brand-dark-sec p-2 sm:p-4">
        {renderMockup()}
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  // Mock State for E-Mall Book Search/Filter
  const [bookFilter, setBookFilter] = useState('All');
  
  // Mock State for AI Disease Prediction checklist
  const [symptoms, setSymptoms] = useState({
    fever: true,
    cough: true,
    fatigue: true,
    dyspnea: false,
    headache: false,
  });

  const toggleSymptom = (key: keyof typeof symptoms) => {
    setSymptoms(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Calculate prediction percentage based on active symptoms
  const activeCount = Object.values(symptoms).filter(Boolean).length;
  const predictionScore = Math.min(Math.round((activeCount / 5) * 94), 98);

  const EMallMockup = () => (
    <div className="w-full bg-white dark:bg-brand-dark rounded-2xl border border-slate-100 dark:border-white/5 overflow-hidden flex flex-col font-sans select-none shadow-sm transition-colors duration-300">
      {/* Browser bar */}
      <div className="h-10 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-[#0c2733] px-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
        </div>
        <div className="bg-white dark:bg-brand-dark border border-slate-100 dark:border-white/5 rounded-md px-3 py-1 flex items-center gap-2 text-[11px] text-slate-400 w-1/2 md:w-1/3">
          <Search className="w-3 h-3 text-slate-300 dark:text-slate-600" />
          <span>emall-bookstore.com/browse</span>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <ShoppingBag className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          <User className="w-4 h-4 text-slate-400 dark:text-slate-500" />
        </div>
      </div>

      {/* Main layout */}
      <div className="flex flex-col md:flex-row min-h-[340px]">
        {/* Sidebar */}
        <aside className="w-full md:w-48 bg-slate-50 dark:bg-[#0c2733] border-r border-slate-100 dark:border-white/5 p-4 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-600 mb-2 hidden md:block">Explore</span>
          {[
            { id: 'All', label: 'All Books' },
            { id: 'CS', label: 'Computer Science' },
            { id: 'Math', label: 'Mathematics' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setBookFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium text-left whitespace-nowrap cursor-pointer transition-colors ${
                bookFilter === tab.id
                  ? 'bg-brand-dark text-white dark:bg-brand-light dark:text-brand-dark'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="text-base font-semibold text-brand-dark dark:text-white">Second-Hand Book Exchange</h4>
              <p className="text-[11px] text-brand-muted dark:text-brand-light-sec/60">Peer-to-peer textbook marketplace</p>
            </div>
            <button className="flex items-center gap-1 text-[11px] border border-slate-200 dark:border-white/10 rounded-md px-2 py-1 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
              <Filter className="w-3 h-3" /> Filter
            </button>
          </div>

          {/* Book Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Introduction to Algorithms", code: "CS", price: "$24.90", cond: "Used - Good", grad: "from-blue-600 to-indigo-700" },
              { title: "Clean Code", code: "CS", price: "$15.50", cond: "Used - Like New", grad: "from-emerald-600 to-teal-700" },
              { title: "Linear Algebra & Applications", code: "Math", price: "$18.00", cond: "Used - Fair", grad: "from-purple-600 to-pink-700" }
            ]
              .filter(b => bookFilter === 'All' || b.code === bookFilter)
              .map((book, idx) => (
                <div key={idx} className="border border-slate-100 dark:border-white/5 rounded-xl p-3 bg-slate-50/50 dark:bg-white/5 hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
                  <div>
                    {/* Fake book cover */}
                    <div className={`h-24 w-full rounded-lg bg-gradient-to-br ${book.grad} p-2 flex flex-col justify-between text-white mb-3 shadow-inner`}>
                      <BookOpen className="w-4 h-4 opacity-75" />
                      <span className="text-[10px] font-mono opacity-80 uppercase tracking-widest">{book.code} Coursework</span>
                    </div>
                    <h5 className="text-xs font-semibold text-brand-dark dark:text-white line-clamp-1 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                      {book.title}
                    </h5>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-mono font-bold text-brand-dark dark:text-brand-light">{book.price}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-200/50 dark:bg-white/10 text-slate-600 dark:text-slate-300 font-medium">
                        {book.cond}
                      </span>
                    </div>
                  </div>
                  <button className="w-full mt-3 bg-brand-dark text-white dark:bg-white/10 dark:text-white dark:hover:bg-white/15 hover:bg-opacity-95 text-[10px] font-medium py-1.5 rounded-lg transition-colors cursor-pointer">
                    Contact Seller
                  </button>
                </div>
              ))}
          </div>
        </main>
      </div>
    </div>
  );

  const AIDiseaseMockup = () => (
    <div className="w-full bg-[#05141b] rounded-2xl border border-white/5 overflow-hidden flex flex-col font-sans select-none shadow-sm">
      {/* Browser Bar */}
      <div className="h-10 border-b border-white/5 bg-[#030d12] px-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/80"></span>
        </div>
        <div className="bg-[#05141b] border border-white/5 rounded-md px-3 py-1 flex items-center gap-2 text-[11px] text-slate-400 w-1/2 md:w-1/3">
          <Brain className="w-3 h-3 text-cyan-400" />
          <span className="font-mono text-cyan-400/80">ai-diagnose-helper.io</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full border border-cyan-400/20 font-mono">
          <Sparkles className="w-3 h-3 animate-pulse" /> ENGINE ACTIVE
        </div>
      </div>

      {/* Main dashboard content */}
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[340px] text-slate-300">
        {/* Left Input Section */}
        <section className="md:col-span-7 p-6 border-r border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <HeartPulse className="w-4 h-4 text-emerald-400" />
              <h4 className="text-sm font-semibold text-white">Symptom Input Matrix</h4>
            </div>
            
            <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
              Check/uncheck active symptoms below to simulate the ML classification decision boundaries.
            </p>

            <div className="flex flex-col gap-2.5">
              {[
                { key: 'fever', label: 'High Fever (> 100.4°F)' },
                { key: 'cough', label: 'Persistent Dry Cough' },
                { key: 'fatigue', label: 'Severe Physical Fatigue' },
                { key: 'dyspnea', label: 'Dyspnea (Shortness of breath)' },
                { key: 'headache', label: 'Acute Throbbing Headache' }
              ].map(symptom => {
                const checked = symptoms[symptom.key as keyof typeof symptoms];
                return (
                  <label 
                    key={symptom.key}
                    onClick={() => toggleSymptom(symptom.key as keyof typeof symptoms)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                      checked 
                        ? 'bg-cyan-500/5 border-cyan-500/30 text-white' 
                        : 'border-white/5 hover:bg-white/5 text-slate-400'
                    }`}
                  >
                    <span className="text-xs">{symptom.label}</span>
                    <div className={`w-4 shadow-inner h-4 rounded flex items-center justify-center border transition-all ${
                      checked 
                        ? 'bg-cyan-400 border-cyan-300' 
                        : 'border-slate-600 bg-[#030d12]'
                    }`}>
                      {checked && <Check className="w-3 h-3 text-slate-900 stroke-[3]" />}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
          <span className="text-[9px] font-mono text-slate-500 mt-4 block">Random forest model decision threshold: 0.50</span>
        </section>

        {/* Right Output Diagnostic Section */}
        <section className="md:col-span-5 p-6 bg-[#030d12]/50 flex flex-col justify-between items-center text-center">
          <div className="w-full flex flex-col items-center">
            <span className="text-[10px] uppercase font-mono text-slate-500 tracking-widest mb-4">Diagnostic Score</span>
            
            {/* Radial score dial */}
            <div className="relative w-28 h-28 flex items-center justify-center mb-4">
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle 
                  cx="56" cy="56" r="48" 
                  className="stroke-[#05141b]" strokeWidth="6" fill="transparent"
                />
                <circle 
                  cx="56" cy="56" r="48" 
                  className="stroke-cyan-500 transition-all duration-500" strokeWidth="6" fill="transparent"
                  strokeDasharray={2 * Math.PI * 48}
                  strokeDashoffset={2 * Math.PI * 48 * (1 - predictionScore / 100)}
                />
              </svg>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-mono font-bold text-white leading-none">{predictionScore}%</span>
                <span className="text-[8px] text-cyan-400 mt-1 font-mono">RISK ESTIMATE</span>
              </div>
            </div>

            {/* Diagnostic readout */}
            <div className="w-full bg-[#05141b] border border-white/5 rounded-xl p-3 flex gap-2.5 items-start text-left">
              <ShieldAlert className={`w-5 h-5 shrink-0 ${predictionScore > 50 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`} />
              <div>
                <p className="text-xs font-semibold text-white">
                  {predictionScore > 50 ? 'High Risk Indication' : 'Mild Concern Alert'}
                </p>
                <p className="text-[10px] text-slate-400 leading-normal mt-0.5">
                  {predictionScore > 50 
                    ? 'Symptoms align with respiratory pathogen profiles. Consult suggested.'
                    : 'System shows minimal risk of acute pathogenic classifications.'
                  }
                </p>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 bg-cyan-500 text-[#030d12] hover:bg-cyan-400 font-semibold text-[11px] py-2.5 rounded-xl transition-all cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.15)] flex items-center justify-center gap-1.5">
            <HeartPulse className="w-3.5 h-3.5" /> Generate Diagnostics Brief
          </button>
        </section>
      </div>
    </div>
  );

  return (
    <section id="projects" className="w-full max-w-[1200px] mx-auto px-6 py-12">
      <div className="flex flex-col gap-20 md:gap-28">
        <ProjectItem 
          name="E-Mall Management System"
          description="Designed and built the responsive frontend for a second-hand book management platform. Applied core visual hierarchy principles, mobile-first responsive layout, and custom components to create a clean, fluid user experience for product listing, search, and interactions."
          renderMockup={EMallMockup}
        />
        <ProjectItem 
          name="AI-Based Disease Prediction System"
          description="Crafted clean user input workflows for an AI-based disease prediction model, ensuring readable symptoms and clear layout outputs for non-technical users. Integrated accessible data structures and high-contrast risk summaries to simplify complex predictive analysis."
          renderMockup={AIDiseaseMockup}
        />
      </div>
    </section>
  );
};
