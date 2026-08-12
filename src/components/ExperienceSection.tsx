import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "RECCSAR Pvt Ltd, Madurai",
    type: "Internship",
    description: "Completed an internship as a Full Stack Developer at RECCSAR Pvt Ltd, Madurai, gaining hands-on exposure to full-stack web development practices, REST APIs, and database integration."
  },
  {
    role: "Frontend Developer Intern",
    company: "Innomatics Research Labs",
    type: "Internship",
    description: "Completed an internship as a Frontend Developer at Innomatics Research Labs, gaining practical experience in frontend development practices, component workflows, and responsive web design."
  },
  {
    role: "UI/UX Design Workshop Participant",
    company: "Figma UI/UX Workshop",
    type: "Workshop",
    description: "Hands-on experience designing user interfaces, creating wireframes, and building interactive design prototypes using Figma."
  }
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="bg-bg py-20 md:py-28">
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
            Career Journey
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
            Work <span className="font-display italic text-text-primary">experience</span>
          </h2>
        </motion.div>

        {/* Experience List */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 md:p-8 rounded-3xl bg-surface/50 border border-stroke/50 space-y-3 hover:bg-surface transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-text-primary font-body">
                    {exp.role}
                  </h3>
                  <div className="text-sm text-[#89AACC] font-mono">
                    {exp.company}
                  </div>
                </div>
                <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-bg text-muted border border-stroke/50 shrink-0 w-max">
                  {exp.type}
                </span>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
