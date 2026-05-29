"use client";

import { motion } from "framer-motion";

const developers = [
  "PRESTIGE",
  "SOBHA",
  "BRIGADE",
  "PURAVANKARA",
  "GODREJ",
  "L&T REALTY",
  "TOTAL ENVIRONMENT",
  "BHARTIYA CITY",
];

export function DeveloperPartnerships() {
  return (
    <section className="py-24 relative overflow-hidden bg-dark">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark/50" />
      
      <div className="text-center mb-10 px-6 relative z-10">
        <p className="font-inter text-[10px] text-cyan uppercase tracking-[0.3em] font-semibold mb-3">Official Channel Partner For</p>
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-2">
          India&apos;s Most <span className="text-gradient-neon">Trusted Builders</span>
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden w-full group">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-dark to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-dark to-transparent pointer-events-none" />
        
        <div className="animate-marquee whitespace-nowrap flex items-center py-6">
          {[...developers, ...developers, ...developers].map((dev, i) => (
            <div key={i} className="mx-12 lg:mx-20 flex items-center justify-center">
              <span className="font-playfair font-black text-2xl md:text-4xl text-white/20 tracking-widest hover:text-white/60 transition-colors duration-300">
                {dev}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
