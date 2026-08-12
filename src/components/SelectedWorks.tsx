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
    <section id="work" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-2">
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-mono block">
              Selected Work
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
              Featured <span className="font-display italic text-text-primary">projects</span>
            </h2>
            <p className="text-sm md:text-base text-muted max-w-md">
              A selection of projects engineered by Sanjay G, from AI verification platforms to responsive web experiences.
            </p>
          </div>

          <a
            href="https://github.com/sanjay30082005"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 group relative rounded-full p-[1px]"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative inline-flex items-center gap-2 rounded-full text-xs font-mono tracking-wider text-text-primary px-5 py-2.5 bg-surface border border-stroke group-hover:border-transparent transition-colors">
              <span>View GitHub</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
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
              className={`${project.span} group relative bg-surface border border-stroke rounded-3xl overflow-hidden min-h-[360px] md:min-h-[420px] flex flex-col justify-end p-6 md:p-8 cursor-pointer`}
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
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent pointer-events-none" />

              {/* Hover Blur Layer */}
              <div className="absolute inset-0 bg-bg/75 opacity-0 group-hover:opacity-100 backdrop-blur-md transition-all duration-500 flex items-center justify-center p-6">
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

              {/* Card Footer Content (Always visible) */}
              <div className="relative z-10 space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-muted">
                  {project.category}
                </span>
                <h3 className="text-xl md:text-2xl font-normal text-text-primary font-body flex items-center justify-between">
                  <span>{project.title}</span>
                  <span className="text-sm font-mono text-muted group-hover:text-text-primary transition-colors">↗</span>
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
