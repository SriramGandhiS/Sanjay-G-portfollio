import React from "react";
import { motion } from "framer-motion";

export const AboutMe: React.FC = () => {
  return (
    <section id="about" className="bg-bg py-16 sm:py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-16 space-y-8 sm:space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true }}
          className="space-y-1.5"
        >
          <span className="text-[10px] sm:text-xs text-muted uppercase tracking-[0.25em] font-mono block">
            Who Am I
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
            About <span className="font-display italic text-text-primary">Me</span>
          </h2>
        </motion.div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Left Column: Sanjay's Image (Scaled nicely on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative max-w-[280px] sm:max-w-md w-full">
              <img
                src="/sanjay.png"
                alt="Sanjay G"
                className="w-full aspect-[4/5] object-cover object-top rounded-2xl shadow-2xl transition-all duration-300 border border-stroke hover:border-white/20"
              />
            </div>
          </motion.div>

          {/* Right Column: Text & Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-5 sm:space-y-6"
          >
            <p className="text-sm sm:text-lg text-text-primary/90 leading-relaxed font-body">
              Hello! I am <strong className="text-text-primary font-semibold">Sanjay G</strong>, a Computer Science Engineering student at <span className="text-text-primary">PSNA College of Engineering and Technology</span>, Dindigul.
            </p>

            <p className="text-xs sm:text-base text-muted leading-relaxed">
              I have hands-on experience building web applications, Python tools, and AI-powered projects. With internship experience in Full Stack and Frontend Development, I enjoy crafting modern web interfaces, wireframing in Figma, and engineering robust application backends.
            </p>

            {/* Quick Metrics (3 Columns or 1 Column depending on screen) */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2">
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface/50 text-center border border-stroke/50">
                <div className="text-xl sm:text-3xl font-display italic text-text-primary">7.4</div>
                <div className="text-[9px] sm:text-xs text-muted font-mono mt-0.5">B.E. CGPA</div>
              </div>

              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface/50 text-center border border-stroke/50">
                <div className="text-xl sm:text-3xl font-display italic text-text-primary">2027</div>
                <div className="text-[9px] sm:text-xs text-muted font-mono mt-0.5">Graduation</div>
              </div>

              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-surface/50 text-center border border-stroke/50">
                <div className="text-xl sm:text-3xl font-display italic text-text-primary">2</div>
                <div className="text-[9px] sm:text-xs text-muted font-mono mt-0.5">Internships</div>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="pt-3 space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-muted">Education</h3>
              
              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="p-3.5 sm:p-4 rounded-xl bg-surface/40 border border-stroke/50 flex flex-col sm:flex-row justify-between sm:items-start gap-1">
                  <div>
                    <div className="font-medium text-text-primary">B.E. Computer Science Engineering</div>
                    <div className="text-[11px] sm:text-xs text-muted mt-0.5">PSNA College of Engineering and Technology, Dindigul</div>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-muted shrink-0">2023 - 2027</span>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-surface/40 border border-stroke/50 flex flex-col sm:flex-row justify-between sm:items-start gap-1">
                  <div>
                    <div className="font-medium text-text-primary">Higher Secondary (CBSE) — 67.2%</div>
                    <div className="text-[11px] sm:text-xs text-muted mt-0.5">Keren Public School, Madurai</div>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-muted shrink-0">2023</span>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-surface/40 border border-stroke/50 flex flex-col sm:flex-row justify-between sm:items-start gap-1">
                  <div>
                    <div className="font-medium text-text-primary">Secondary (CBSE) — 75%</div>
                    <div className="text-[11px] sm:text-xs text-muted mt-0.5">Keren Public School, Madurai</div>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono text-muted shrink-0">2022</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
