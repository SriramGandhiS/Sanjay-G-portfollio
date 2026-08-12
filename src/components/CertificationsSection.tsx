import React from "react";
import { motion } from "framer-motion";

const certs = [
  { title: "Frontend Development Certification", issuer: "Innomatics Research Labs" },
  { title: "Generative AI Certification", issuer: "Great Learning" },
  { title: "Problem Solving Badge", issuer: "HackerRank" },
  { title: "UI/UX Wireframing & Prototyping", issuer: "Figma Workshop" }
];

export const CertificationsSection: React.FC = () => {
  return (
    <section className="bg-bg py-20 md:py-28">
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
            Credentials
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary tracking-tight font-normal">
            Certifications & <span className="font-display italic text-text-primary">workshops</span>
          </h2>
        </motion.div>

        {/* Certifications List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-surface/50 space-y-2 flex flex-col justify-between hover:bg-surface transition-colors border border-stroke/40"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted block mb-1">
                  Verified Credential
                </span>
                <h3 className="text-base font-semibold text-text-primary">{cert.title}</h3>
              </div>
              <div className="text-xs text-muted font-mono pt-3">
                {cert.issuer}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
