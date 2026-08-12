import React from "react";
import { motion } from "framer-motion";

export const Stats: React.FC = () => {
  const statItems = [
    { value: "7.4", label: "B.E. Computer Science CGPA", sub: "PSNA College | Expected 2027" },
    { value: "2", label: "Development Internships", sub: "RECCSAR & Innomatics Research Labs" },
    { value: "100%", label: "Responsive & User-Centered", sub: "React, Next.js & Figma UI/UX" }
  ];

  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {statItems.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-surface/40 space-y-2 hover:bg-surface transition-colors border border-stroke/40"
            >
              <div className="text-5xl md:text-6xl font-display italic text-text-primary">
                {stat.value}
              </div>
              <div className="text-base font-medium text-text-primary">{stat.label}</div>
              <div className="text-xs text-muted font-mono">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
