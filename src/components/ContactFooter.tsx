import React, { useEffect, useRef } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";

const hlsUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export const ContactFooter: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // HLS Video Setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: true });
      hls.loadSource(hlsUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch(() => {});
      });
    }
  }, []);

  // GSAP Infinite Marquee
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const tween = gsap.to(marquee, {
      xPercent: -50,
      duration: 35,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  const socialLinks = [
    { name: "LinkedIn", href: "https://linkedin.com/in/sanjay-g-30082005" },
    { name: "GitHub", href: "https://github.com/sanjay30082005" },
    { name: "Email", href: "mailto:sanjay30082005@gmail.com" },
    { name: "Phone", href: "tel:+919843481077" }
  ];

  return (
    <footer id="contact" className="relative bg-bg pt-16 sm:pt-20 pb-10 overflow-hidden">
      {/* Background Video (Flipped vertically scale-y-[-1]) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 w-full space-y-12 sm:space-y-16">
        {/* Full-width Marquee Track */}
        <div className="w-full overflow-hidden whitespace-nowrap pointer-events-none py-4 sm:py-6 bg-black/40">
          <div ref={marqueeRef} className="inline-flex whitespace-nowrap text-xl sm:text-4xl md:text-5xl font-display italic tracking-wider text-text-primary/70">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mx-4 sm:mx-6">
                SANJAY G • FULL STACK & FRONTEND DEVELOPER •
              </span>
            ))}
          </div>
        </div>

        {/* Centered Connect With Me */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col items-center text-center space-y-6 sm:space-y-8 py-4 sm:py-8">
          <div className="space-y-2.5 max-w-xl">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-muted block">
              Contact
            </span>
            <h2 className="text-3xl sm:text-6xl lg:text-7xl font-display italic text-text-primary">
              Connect with me
            </h2>
            <p className="text-xs sm:text-base text-muted leading-relaxed px-2">
              Open for full-stack developer opportunities, frontend roles, software engineering internships, and project collaborations.
            </p>
          </div>

          {/* Interactive Hover Connect Button (Responsive Text) */}
          <div className="pt-2 sm:pt-4 w-full max-w-xs sm:max-w-none flex justify-center">
            <a
              href="mailto:sanjay30082005@gmail.com"
              className="group relative inline-flex items-center justify-center rounded-full p-[2px] w-full sm:w-auto active:scale-95 transition-transform duration-200"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-80 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
              <span className="relative inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full text-xs sm:text-lg font-semibold px-5 sm:px-8 py-3.5 sm:py-4 bg-surface text-text-primary group-hover:bg-bg transition-colors duration-300 w-full sm:w-auto break-all sm:break-normal">
                <span>sanjay30082005@gmail.com</span>
                <span className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform shrink-0">↗</span>
              </span>
            </a>
          </div>

          {/* Direct Details Row */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 pt-4 text-xs font-mono text-muted">
            <a
              href="https://linkedin.com/in/sanjay-g-30082005"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-full bg-surface/70 border border-white/5 hover:text-text-primary active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span>🔗 LinkedIn Profile</span>
              <span>↗</span>
            </a>

            <a
              href="https://github.com/sanjay30082005"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-full bg-surface/70 border border-white/5 hover:text-text-primary active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span>🐙 GitHub Profile</span>
              <span>↗</span>
            </a>

            <div className="px-3.5 py-2 rounded-full bg-surface/70 border border-white/5">
              📍 Madurai, Tamil Nadu
            </div>

            <div className="px-3.5 py-2 rounded-full bg-surface/70 border border-white/5">
              📞 +91 98434 81077
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] sm:text-xs text-muted font-mono text-center sm:text-left">
          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Availability Badge */}
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Available for projects & entry-level roles</span>
          </div>

          <div>© {new Date().getFullYear()} Sanjay G. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
};
