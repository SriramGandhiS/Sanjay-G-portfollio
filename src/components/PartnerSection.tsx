import React, { useRef, useState } from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { Button } from './Button';

const MOCKUP_THUMBNAILS = [
  "/e_mall_bookstore_ui.png",
  "/disease_prediction_ui.png"
];

interface Particle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  imgUrl: string;
}

export const PartnerSection: React.FC = () => {
  const { ref: sectionRef, isInView } = useInViewAnimation(0.1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const lastSpawnTime = useRef<number>(0);
  const particleIdCounter = useRef<number>(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastSpawnTime.current < 80) return; // limit spawning rate to min 80ms
    lastSpawnTime.current = now;

    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Get mouse position relative to container
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const randomRotation = Math.random() * 20 - 10; // -10 to +10 deg
    const randomImg = MOCKUP_THUMBNAILS[Math.floor(Math.random() * MOCKUP_THUMBNAILS.length)];
    const newId = particleIdCounter.current++;

    const newParticle: Particle = {
      id: newId,
      x,
      y,
      rotation: randomRotation,
      imgUrl: randomImg
    };

    setParticles((prev) => [...prev, newParticle]);

    // Remove particle after 1000ms
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newId));
    }, 1000);
  };

  return (
    <section 
      ref={sectionRef}
      className={`w-full py-12 px-6 opacity-0 transition-all duration-700 ${
        isInView ? 'animate-fade-in-up' : ''
      }`}
    >
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative max-w-7xl mx-auto py-32 md:py-48 rounded-[40px] bg-slate-50 dark:bg-brand-dark-sec border border-slate-100 dark:border-brand-muted/10 shadow-[0_4px_30px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col items-center justify-center text-center cursor-crosshair select-none"
      >
        {/* Spawned Particle Thumbnails of Vigneshwaran's actual projects */}
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute pointer-events-none rounded-xl overflow-hidden shadow-lg border border-white/20 animate-particle-fade-out"
            style={{
              left: p.x,
              top: p.y,
              width: '120px',
              height: '80px',
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
              backgroundImage: `url(${p.imgUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 10
            }}
          />
        ))}

        <div className="relative z-20 px-6">
          <h2 className="font-serif text-[44px] md:text-[64px] lg:text-[80px] leading-tight text-brand-dark dark:text-brand-light tracking-tight mb-12">
            Let's collaborate
          </h2>
          
          <a href="mailto:mvigneshwaran504@gmail.com" className="inline-block">
            <Button variant="primary" className="flex items-center gap-3 pr-8 pl-6 py-4">
              <img 
                src="/vigneshwaran.png" 
                alt="Vigneshwaran M" 
                className="w-10 h-10 rounded-full object-cover border border-white/20"
              />
              <span className="font-sans font-semibold tracking-tight text-base">
                Start chat with Vigneshwaran
              </span>
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
