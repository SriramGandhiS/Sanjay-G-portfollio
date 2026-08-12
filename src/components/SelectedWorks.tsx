import React from "react";
import { motion } from "framer-motion";

interface Project {
  title: string;
  category: string;
  span: string;
  image: string;
  description: string;
  githubUrl: string;
  tech: string[];
}

const projects: Project[] = [
  {
    title: "TruthLens — Fake News Detection",
    category: "Full Stack AI Platform",
    span: "md:col-span-7",
    image: "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
    description: "AI-powered fake news detection platform with text, URL, image, and PDF analysis using FastAPI backend, Supabase, and real-time credibility scoring.",
    githubUrl: "https://github.com/sanjay30082005",
    tech: ["FastAPI", "Supabase", "React", "Python", "AI Verification"]
  },
  {
    title: "Coffee Shop Experience Web App",
    category: "Responsive Web Platform",
    span: "md:col-span-5",
    image: "https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif",
    description: "Responsive coffee shop landing platform built with mobile-first CSS, fluid grid layouts, and interactive menu component flows.",
    githubUrl: "https://github.com/sanjay30082005",
    tech: ["HTML5", "CSS3", "JavaScript", "Mobile-First"]
  }
];

export const SelectedWorks: React.FC = () => {
  return (
    <section id="work" className="bg-bg py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-16 space-y-8 sm:space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-1.5">
            <span className="text-[10px] sm:text-xs text-muted uppercase tracking-[0.25em] font-mono block">
              Selected Work
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
              Featured <span className="font-display italic text-text-primary">projects</span>
            </h2>
            <p className="text-xs sm:text-base text-muted max-w-md">
              A selection of projects engineered by Sanjay G, from AI verification platforms to responsive web experiences.
            </p>
          </div>

          <a
            href="https://github.com/sanjay30082005"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 group relative rounded-full p-[1px] shrink-0 self-start sm:self-auto"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative inline-flex items-center gap-2 rounded-full text-xs font-mono tracking-wider text-text-primary px-4 sm:px-5 py-2 sm:py-2.5 bg-surface border border-stroke group-hover:border-transparent transition-colors">
              <span>View GitHub</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {projects.map((project, idx) => (
            <motion.a
              key={idx}
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true }}
              className={`${project.span} group relative bg-surface border border-stroke rounded-3xl overflow-hidden min-h-[340px] sm:min-h-[420px] flex flex-col justify-end p-5 sm:p-8 cursor-pointer active:scale-[0.99] transition-transform`}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />

              {/* Halftone Pattern Overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-20 mix-blend-multiply"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />

              {/* Gradient Dark Backdrop */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/10 pointer-events-none" />

              {/* Hover Blur Layer (Desktop) */}
              <div className="absolute inset-0 bg-bg/85 opacity-0 md:group-hover:opacity-100 backdrop-blur-md transition-all duration-500 hidden md:flex items-center justify-center p-6">
                <div className="text-center space-y-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="inline-flex items-center gap-2 rounded-full p-[1px] accent-gradient">
                    <div className="bg-surface px-5 py-2 rounded-full text-xs font-mono text-text-primary">
                      View — <span className="font-display italic text-base">{project.title}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted max-w-xs mx-auto leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-stroke/60 text-muted border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Content (Always visible on mobile & desktop) */}
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-muted block">
                  {project.category}
                </span>
                <h3 className="text-lg sm:text-2xl font-normal text-text-primary font-body flex items-center justify-between gap-2">
                  <span>{project.title}</span>
                  <span className="text-sm font-mono text-muted shrink-0">↗</span>
                </h3>
                <p className="text-xs text-muted/90 md:hidden leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1 md:hidden">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-bg/80 text-muted border border-stroke"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
