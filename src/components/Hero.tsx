import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";

const roles = ["Full Stack Developer", "Frontend Developer", "UI/UX Specialist", "React & Next.js Engineer"];
const hlsUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);

  // HLS Video Initialization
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
      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch(() => {});
      });
    }
  }, []);

  // Scroll listener for Navbar shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Role Cycling every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1, ease: "power3.out" }
      );
      gsap.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, delay: 0.3, ease: "power3.out", stagger: 0.1 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center overflow-hidden bg-bg">
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Floating Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-3 sm:pt-6 px-3">
        <nav
          className={`inline-flex items-center max-w-full rounded-full backdrop-blur-md border border-white/10 bg-surface/90 px-1.5 sm:px-2 py-1.5 transition-all duration-300 ${
            isScrolled ? "shadow-lg shadow-black/40 bg-surface/95" : ""
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full p-[1px] accent-gradient transition-transform duration-300 hover:scale-110"
          >
            <div className="w-full h-full bg-bg rounded-full flex items-center justify-center">
              <span className="font-display italic text-xs sm:text-[13px] text-text-primary">SG</span>
            </div>
          </a>

          {/* Divider */}
          <div className="w-px h-4 sm:h-5 bg-stroke mx-1 sm:mx-2 hidden sm:block" />

          {/* Nav Links */}
          <div className="flex items-center space-x-0.5 sm:space-x-1">
            {["Home", "About", "Experience", "Skills", "Work"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setActiveTab(link)}
                className={`text-[11px] sm:text-sm rounded-full px-2.5 sm:px-4 py-1 sm:py-2 transition-all duration-300 ${
                  activeTab === link
                    ? "text-text-primary bg-stroke/60 font-medium"
                    : "text-muted hover:text-text-primary hover:bg-stroke/40"
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-px h-4 sm:h-5 bg-stroke mx-1 sm:mx-2" />

          {/* Contact Button */}
          <a
            href="#contact"
            className="group relative inline-flex items-center text-[11px] sm:text-sm text-text-primary rounded-full px-2.5 sm:px-4 py-1 sm:py-2 overflow-hidden"
          >
            <span className="absolute inset-[-2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-1 bg-surface rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 backdrop-blur-md">
              <span>Contact</span>
              <span className="text-[10px] sm:text-xs">↗</span>
            </span>
          </a>
        </nav>
      </header>

      {/* Hero Centered Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-4 sm:px-6 pt-28 sm:pt-40 my-auto">
        {/* Eyebrow */}
        <div className="blur-in text-[10px] sm:text-xs text-muted uppercase tracking-[0.25em] sm:tracking-[0.3em] mb-4 sm:mb-8 font-mono">
          CSE STUDENT & FULL STACK DEVELOPER
        </div>

        {/* Name */}
        <h1 className="name-reveal text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic leading-[0.95] sm:leading-[0.9] tracking-tight text-text-primary mb-4 sm:mb-6">
          Sanjay G
        </h1>

        {/* Role Line */}
        <div className="blur-in text-base sm:text-xl md:text-2xl text-muted mb-4 sm:mb-6">
          A{" "}
          <span
            key={roleIndex}
            className="font-display italic text-text-primary animate-role-fade-in inline-block px-1"
          >
            {roles[roleIndex]}
          </span>{" "}
          from Madurai, India.
        </div>

        {/* Description */}
        <p className="blur-in text-xs sm:text-base text-muted max-w-xs sm:max-w-md mb-8 sm:mb-12 leading-relaxed">
          Computer Science Engineering student at PSNA College building web applications, AI-powered tools, and modern UI/UX design systems.
        </p>

        {/* CTA Buttons */}
        <div className="blur-in inline-flex flex-wrap justify-center gap-3 sm:gap-4">
          {/* See Works (Solid) */}
          <a
            href="#work"
            className="group relative rounded-full p-[1px] transition-transform duration-300 active:scale-95 sm:hover:scale-105"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-medium px-5 sm:px-7 py-3 sm:py-3.5 bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary transition-colors duration-300">
              See Projects
            </span>
          </a>

          {/* About Me (Outlined) */}
          <a
            href="#about"
            className="group relative rounded-full p-[1px] transition-transform duration-300 active:scale-95 sm:hover:scale-105"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-medium px-5 sm:px-7 py-3 sm:py-3.5 border-2 border-stroke bg-bg text-text-primary group-hover:border-transparent transition-colors duration-300">
              About Me
            </span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 flex flex-col items-center pb-6 pt-2">
        <span className="text-[9px] sm:text-[10px] text-muted uppercase tracking-[0.2em] mb-1.5 font-mono">SCROLL</span>
        <div className="w-px h-8 sm:h-10 bg-stroke relative overflow-hidden">
          <div className="w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
