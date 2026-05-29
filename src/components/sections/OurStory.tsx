"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: "2023", title: "Founded", desc: "Diggaj Realty was born with a mission to bring transparency and data-backed advisory to Bangalore real estate." },
  { year: "2023", title: "Tier-1 Partnerships", desc: "Secured direct channel partner mandates with top developers like Prestige, Sobha, and Godrej." },
  { year: "2024", title: "₹50Cr Milestone", desc: "Facilitated over ₹50 Crores in property transactions, proving our unbiased advisory model works." },
  { year: "2024", title: "500+ Clients", desc: "Guided 500+ families and investors to the perfect property with zero brokerage charged." },
  { year: "2025", title: "₹200Cr+ Portfolio", desc: "Today we manage an exclusive portfolio of pre-launch opportunities across high-growth corridors." },
];

export function OurStory() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const cards = cardsRef.current;
      if (!track || !cards.length) return;

      // Ensure 3D perspective on the container
      gsap.set(track, { perspective: 1500 });

      // 1. Horizontal Scroll Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${cards.length * 100}%`, // Scroll distance based on number of cards
          pin: true,
          scrub: 1,
        }
      });

      // Move the track horizontally so the last card ends up in the center
      // xPercent moves the track relative to its own width. 
      // We want to move it left by exactly (N-1) card widths.
      tl.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none"
      });

      // 2. 3D Tilt Effect on Update
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: `+=${cards.length * 100}%`,
        onUpdate: () => {
          const vw = window.innerWidth;
          const center = vw / 2;
          
          cards.forEach((card) => {
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.left + rect.width / 2;
            const distFromCenter = cardCenter - center;
            
            // Normalize distance: -1 at left edge, 1 at right edge
            let normalized = distFromCenter / (vw / 1.5);
            normalized = Math.max(-1, Math.min(1, normalized));

            // Apply 3D rotation (rotateY), scale, and opacity
            gsap.set(card, {
              rotateY: normalized * 50, // Tilt up to 50 degrees
              z: -Math.abs(normalized) * 200, // Push back into Z space at edges
              scale: 1 - Math.abs(normalized) * 0.15,
              opacity: 1 - Math.abs(normalized) * 0.6,
              transformOrigin: "center center",
            });
          });
        }
      });

      // Trigger an initial update to set the first card's 3D state
      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full bg-dark">
      <section ref={containerRef} id="our-story" className="h-screen w-full relative overflow-hidden flex flex-col justify-center">
        
        {/* Decorative watermark */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-playfair font-black select-none pointer-events-none text-white/[0.02]"
          style={{ fontSize: "clamp(6rem,20vw,20rem)", lineHeight: 1, whiteSpace: "nowrap", zIndex: 0 }}>
          MILESTONES
        </div>

        <div className="absolute top-20 left-0 w-full text-center z-20">
          <p className="section-label justify-center mb-5">Our Journey</p>
          <h2 className="section-heading">Built on <span className="text-gradient-neon">Trust</span></h2>
        </div>

        {/* Track Container */}
        <div className="relative w-full h-[60vh] flex items-center z-10 overflow-visible mt-20">
          <div ref={trackRef} className="flex gap-20 px-[50vw] items-center h-full w-max" style={{ transformStyle: "preserve-3d" }}>
            {milestones.map((m, i) => (
              <div
                key={i}
                ref={(el) => {
                  if (el) cardsRef.current[i] = el;
                }}
                className="w-[85vw] max-w-[450px] flex-shrink-0 card-base bg-dark-surface/90 backdrop-blur-xl p-10 md:p-14 text-center border border-cyan/20 rounded-3xl"
                style={{ 
                  boxShadow: "0 25px 50px -12px rgba(6, 182, 212, 0.15)",
                  transformStyle: "preserve-3d" 
                }}
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-cyan/10 border border-cyan/30 flex items-center justify-center mb-6" style={{ transform: "translateZ(30px)" }}>
                  <span className="font-playfair font-bold text-cyan text-xl">{i + 1}</span>
                </div>
                <span className="font-inter text-xs text-purple-light tracking-[0.3em] uppercase font-bold block mb-3" style={{ transform: "translateZ(40px)" }}>
                  {m.year}
                </span>
                <h3 className="font-playfair text-3xl font-bold text-white mb-4" style={{ transform: "translateZ(50px)" }}>
                  {m.title}
                </h3>
                <p className="font-inter text-white/50 text-base md:text-lg leading-relaxed" style={{ transform: "translateZ(20px)" }}>
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 left-0 w-full text-center z-20">
          <p className="text-white/30 font-inter text-xs tracking-[0.3em] uppercase animate-pulse">Scroll to explore &rarr;</p>
        </div>
      </section>
    </div>
  );
}
