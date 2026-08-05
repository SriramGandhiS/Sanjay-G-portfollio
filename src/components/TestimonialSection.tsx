import React, { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { useInViewAnimation } from "../hooks/useInViewAnimation";

export const TestimonialSection: React.FC = () => {
  const { ref, isInView } = useInViewAnimation<HTMLDivElement>(0.1);
  const imgContainerRef = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!imgContainerRef.current) return;
      const rect = imgContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
        const calculateOffset = (progress - 0.5) * 150; // max offset ~150-200px
        setOffsetY(calculateOffset);
      }
    };

    const onScroll = () => {
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section ref={ref} className="py-12 px-6 max-w-2xl mx-auto text-center flex flex-col items-center">
      {/* Quote Icon */}
      <div
        className={`mb-4 text-slate-900 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
        style={{ animationDelay: "0.1s" }}
      >
        <Quote className="w-6 h-6 text-slate-900" />
      </div>

      {/* Quote Text */}
      <h2
        className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight font-normal mb-4 ${
          isInView ? "animate-fade-in-up" : "opacity-0"
        }`}
        style={{ animationDelay: "0.2s" }}
      >
        I left <span className="font-serif italic font-medium">Apple</span> to build the studio I always wanted to work with
      </h2>

      {/* Author */}
      <p
        className={`italic text-sm text-[#273C46] mb-8 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
        style={{ animationDelay: "0.3s" }}
      >
        Viktor Oddy
      </p>

      {/* Company Logos */}
      <div
        className={`flex items-center justify-center gap-8 mb-12 text-slate-900 font-medium ${
          isInView ? "animate-fade-in-up" : "opacity-0"
        }`}
        style={{ animationDelay: "0.4s" }}
      >
        <span className="w-[80px] text-[24px] text-center">Apple</span>
        <span className="w-[83px] text-[24px] text-center font-bold tracking-wider">IDEO</span>
        <span className="w-[110px] text-[24px] text-center font-semibold">Polygon</span>
      </div>

      {/* Parallax Image */}
      <div
        ref={imgContainerRef}
        className={`overflow-hidden rounded-2xl w-full max-w-xs shadow-lg ${
          isInView ? "animate-fade-in-up" : "opacity-0"
        }`}
        style={{ animationDelay: "0.5s" }}
      >
        <img
          src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260330_103804_7aa5494f-4d5b-432e-9dc7-20715275f143.png&w=1280&q=85"
          alt="Chris Halaska"
          className="w-full max-w-xs rounded-2xl shadow-lg object-cover transition-transform duration-100 ease-out"
          style={{
            transform: `translateY(${offsetY}px) scale(1.1)`,
          }}
        />
      </div>
    </section>
  );
};
