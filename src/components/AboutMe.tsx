import React from "react";
import { motion } from "framer-motion";

export const AboutMe: React.FC = () => {
  return (
    <section id="about" className="bg-bg py-20 md:py-28">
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
            Who Am I
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
            About <span className="font-display italic text-text-primary">Me</span>
          </h2>
        </motion.div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Sanjay's Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative max-w-md w-full">
              <img
                src="/sanjay.png"
                alt="Sanjay G"
                className="w-full aspect-[4/5] object-cover object-top rounded-2xl shadow-xl transition-all duration-300 border border-stroke hover:border-white/20"
              />
            </div>
          </motion.div>

          {/* Right Column: Text & Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-base sm:text-lg text-text-primary/90 leading-relaxed font-body">
              Hello! I am <strong className="text-text-primary font-semibold">Sanjay G</strong>, a Computer Science Engineering student at <span className="text-text-primary">PSNA College of Engineering and Technology</span>, Dindigul.
            </p>

            <p className="text-sm sm:text-base text-muted leading-relaxed">
              I have hands-on experience building web applications, Python tools, and AI-powered projects. With internship experience in Full Stack and Frontend Development, I enjoy crafting modern web interfaces, wireframing in Figma, and engineering robust application backends.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-surface/50 text-center border border-stroke/50">
                <div className="text-2xl sm:text-3xl font-display italic text-text-primary">7.4</div>
                <div className="text-xs text-muted font-mono mt-1">B.E. CGPA</div>
              </div>

              <div className="p-4 rounded-2xl bg-surface/50 text-center border border-stroke/50">
                <div className="text-2xl sm:text-3xl font-display italic text-text-primary">2027</div>
                <div className="text-xs text-muted font-mono mt-1">Expected Graduation</div>
              </div>

              <div className="p-4 rounded-2xl bg-surface/50 text-center col-span-2 sm:col-span-1 border border-stroke/50">
                <div className="text-2xl sm:text-3xl font-display italic text-text-primary">2</div>
                <div className="text-xs text-muted font-mono mt-1">Internships Completed</div>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="pt-4 space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted">Education</h3>
              
              <div className="space-y-3 text-sm">
                <div className="p-4 rounded-xl bg-surface/40 border border-stroke/50 flex justify-between items-start">
                  <div>
                    <div className="font-medium text-text-primary">B.E. Computer Science Engineering</div>
                    <div className="text-xs text-muted mt-0.5">PSNA College of Engineering and Technology, Dindigul</div>
                  </div>
                  <span className="text-xs font-mono text-muted shrink-0 ml-2">2023 - 2027</span>
                </div>

                <div className="p-4 rounded-xl bg-surface/40 border border-stroke/50 flex justify-between items-start">
                  <div>
                    <div className="font-medium text-text-primary">Higher Secondary (CBSE) — 67.2%</div>
                    <div className="text-xs text-muted mt-0.5">Keren Public School, Madurai</div>
                  </div>
                  <span className="text-xs font-mono text-muted shrink-0 ml-2">2023</span>
                </div>

                <div className="p-4 rounded-xl bg-surface/40 border border-stroke/50 flex justify-between items-start">
                  <div>
                    <div className="font-medium text-text-primary">Secondary (CBSE) — 75%</div>
                    <div className="text-xs text-muted mt-0.5">Keren Public School, Madurai</div>
                  </div>
                  <span className="text-xs font-mono text-muted shrink-0 ml-2">2022</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
