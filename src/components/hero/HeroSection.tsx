"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroHeadline } from "./HeroHeadline";
import { StatsCounter } from "./StatsCounter";
import { Meteors } from "@/components/ui/Meteors";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const buildingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = buildingRef.current;
    if (!el) return;

    // 1. Initial Load Animation (Cinematic zoom-out reveal synced with shutter)
    gsap.fromTo(
      el,
      { scale: 1.6, opacity: 0, y: 150 },
      { 
        scale: 1, 
        opacity: 1, 
        y: 0, 
        duration: 3, 
        ease: "power3.out",
        delay: 2.0 // Wait for shutter to start opening
      }
    );

    // 2. Scrollytelling Interaction (Zoom in and move away as user scrolls down)
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 1.2, // Smooth scrubbing
      animation: gsap.to(el, {
        scale: 2.5, // Extreme zoom as user scrolls
        y: -250, // Move up dramatically
        opacity: 0, // Fade out into the background
        ease: "none",
      }),
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#030712" }}
    >
      {/* Background gradients and noise */}
      <div className="absolute inset-0 noise z-0" />
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        background: "radial-gradient(circle at 50% -20%, rgba(168,85,247,0.15) 0%, rgba(6,182,212,0.1) 35%, transparent 70%)",
      }} />
      <Meteors number={15} />

      {/* 3D Interactive Grid Floor */}
      <div 
        className="absolute bottom-0 left-0 w-full h-[45vh] pointer-events-none z-0"
        style={{
          perspective: "800px",
          maskImage: "linear-gradient(to top, black 20%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, black 20%, transparent 100%)",
        }}
      >
        <div
          className="w-[200vw] h-[200vh] -ml-[50vw] opacity-[0.15]"
          style={{
            transform: "rotateX(75deg) translateY(150px) translateZ(-200px)",
            transformOrigin: "center top",
            backgroundImage: "linear-gradient(rgba(6,182,212,1) 2px, transparent 2px), linear-gradient(90deg, rgba(6,182,212,1) 2px, transparent 2px)",
            backgroundSize: "60px 60px",
            animation: "gridMove 2s linear infinite"
          }}
        />
      </div>

      {/* Hero Skyscraper Image (Cutout) */}
      <div 
        ref={buildingRef}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[95vh] pointer-events-none z-[1] mix-blend-lighten"
        style={{
          maskImage: "linear-gradient(to top, transparent 0%, black 15%, black 100%)",
          WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 15%, black 100%)",
          transformOrigin: "center bottom"
        }}
      >
        <Image
          src="/images/skyscraper_cutout.png"
          alt="Modern futuristic skyscraper"
          fill
          className="object-contain object-bottom"
          priority
          sizes="(max-width: 1024px) 100vw, 900px"
        />
      </div>

      {/* Gradient overlay to ensure text is readable over the image */}
      <div className="absolute inset-0 pointer-events-none" style={{
        zIndex: 2,
        background: "linear-gradient(to bottom, rgba(3,7,18,0.2) 0%, rgba(3,7,18,0.6) 40%, rgba(3,7,18,0.95) 85%, #030712 100%)",
      }} />

      {/* Content */}
      <div className="relative w-full flex flex-col items-center px-6 pt-32 pb-10" style={{ zIndex: 10 }}>
        {/* Eyebrow badge */}
        <div
          className="mb-8 flex items-center gap-2"
          style={{ opacity: 0, animation: "fadeUp 0.6s ease 2.8s forwards" }}
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full font-inter text-[11px] tracking-[0.2em] uppercase font-bold"
            style={{
              background: "rgba(6,182,212,0.1)",
              border: "1px solid rgba(6,182,212,0.3)",
              color: "#22d3ee",
              boxShadow: "0 0 15px rgba(6,182,212,0.2)"
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-light animate-pulse" style={{ background: "#22d3ee" }} />
            Bangalore&apos;s Tech-Forward Realty
          </div>
        </div>

        <HeroHeadline />
        
        {/* Wrap StatsCounter to delay it */}
        <div style={{ opacity: 0, animation: "fadeUp 0.8s ease 3.4s forwards" }}>
          <StatsCounter />
        </div>

        {/* Scroll cue */}
        <div
          className="mt-20 flex flex-col items-center gap-3"
          style={{ opacity: 0, animation: "fadeUp 0.8s ease 3.8s forwards" }}
        >
          <span className="font-inter text-[10px] tracking-[0.3em] text-white/30 uppercase font-semibold">Discover More</span>
          <div className="relative w-px h-14">
            <div className="absolute inset-0 bg-white/10" />
            <div className="absolute top-0 left-0 w-full"
              style={{ 
                animation: "scrollLine 2s ease-in-out infinite", 
                height: "40%",
                background: "linear-gradient(to bottom, #06b6d4, #a855f7)",
                boxShadow: "0 0 10px #a855f7"
              }}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollLine {
          0%   { top: 0; height: 0; opacity: 1; }
          50%  { top: 0; height: 100%; opacity: 1; }
          100% { top: 100%; height: 0; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
