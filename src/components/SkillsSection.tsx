import React from "react";
import { motion } from "framer-motion";

const sanjaySkills = [
  {
    category: "Languages & Core",
    items: ["Java", "Python", "JavaScript", "SQL"]
  },
  {
    category: "Web & Frameworks",
    items: ["HTML5", "CSS3", "React", "Next.js", "FastAPI", "Responsive Design"]
  },
  {
    category: "Design & AI Tools",
    items: ["Figma", "UI/UX Wireframing", "Prompt Engineering", "Supabase", "Git & GitHub", "VS Code"]
  }
];

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="bg-bg py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true }}
          className="space-y-2"
        >
          <span className="text-xs text-muted uppercase tracking-[0.3em] font-mono block">
            Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
            Technical <span className="font-display italic text-text-primary">skills</span>
          </h2>
        </motion.div>

        {/* Simplified Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sanjaySkills.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-surface/50 space-y-4 hover:bg-surface transition-colors border border-stroke/40"
            >
              <h3 className="text-base font-semibold text-text-primary font-body">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <span
                    key={i}
                    className="text-sm text-muted font-body"
                  >
                    {skill}{i < group.items.length - 1 ? " •" : ""}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
