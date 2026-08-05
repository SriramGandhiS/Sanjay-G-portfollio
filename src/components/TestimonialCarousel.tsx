import React, { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useInViewAnimation } from "../hooks/useInViewAnimation";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

const rawTestimonials: Testimonial[] = [
  {
    name: "Marcus Anderson",
    role: "CEO",
    company: "Data.storage",
    quote: "With very little guidance team delivered designs that were consistently spot on. Their attention to detail is remarkable.",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "alexwu",
    role: "Founder",
    company: "Nexgate",
    quote: "Viktor led the creation of our best fundraising deck to date! Investors immediately commented on how clean and persuasive it was.",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "James Mitchell",
    role: "VP Product",
    company: "LaunchPad",
    quote: "Working with Viktor transformed our product vision into a sleek, intuitive reality. Execution speed was unparalleled.",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "Rachel Foster",
    role: "Co-founder",
    company: "Nexus Labs",
    quote: "The design quality exceeded our expectations on every front. High-touch, fast, and extraordinarily talented crew.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    name: "David Zhang",
    role: "Head of Design",
    company: "Paradigm Labs",
    quote: "Incredible work from start to finish. They truly understand what it takes to build modern, standout software brands.",
    avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
];

// Tripled for infinite loop calculations
const testimonials = [...rawTestimonials, ...rawTestimonials, ...rawTestimonials];

export const TestimonialCarousel: React.FC = () => {
  const { ref, isInView } = useInViewAnimation<HTMLDivElement>(0.1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<any>(null);

  useEffect(() => {
    if (isPaused) return;

    timeoutRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => {
      if (timeoutRef.current) clearInterval(timeoutRef.current);
    };
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section ref={ref} className="w-full py-20 overflow-hidden">
      {/* Header Row */}
      <div
        className={`px-6 mb-10 md:max-w-4xl md:ml-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isInView ? "animate-fade-in-up" : "opacity-0"
        }`}
        style={{ animationDelay: "0.1s" }}
      >
        <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight font-normal">
          What <span className="font-serif italic font-medium">builders</span> say
        </h2>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-black text-black" />
            ))}
          </div>
          <span className="text-sm font-semibold text-[#0D212C] ml-1">Clutch 5/5</span>
        </div>
      </div>

      {/* Carousel Track Container */}
      <div
        className="relative w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="flex gap-6 transition-transform duration-800 ease-[cubic-bezier(0.4,0,0.2,1)] px-6"
          style={{
            transform: `translateX(-${currentIndex * 451.5}px)`,
          }}
        >
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="w-[calc(100vw-48px)] md:w-[427.5px] shrink-0 bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-20 py-8 flex flex-col justify-between"
            >
              <div>
                {/* SVG Quote Icon */}
                <svg className="w-8 h-8 text-[#0D212C] mb-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <p className="text-base text-[#0D212C] leading-relaxed mb-6 font-normal">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover shrink-0"
                />
                <div>
                  <div className="font-semibold text-sm text-[#0D212C]">{item.name}</div>
                  <div className="text-xs text-[#273C46]/70">
                    → {item.role}, {item.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next Navigation Controls */}
      <div className="px-6 mt-8 md:max-w-4xl md:ml-auto flex items-center justify-end gap-3">
        <button
          onClick={handlePrev}
          className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-[#0D212C] hover:text-white transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-[#0D212C] hover:text-white transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
