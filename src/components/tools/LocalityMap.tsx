"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const corridors = [
  {
    id: "north",
    name: "North Bangalore",
    subtitle: "Aerotropolis & Tech Parks",
    x: "50%",
    y: "20%",
    roi: "12-15%",
    avgPrice: "₹8,500/sqft",
    description: "Driven by KIA (Airport) and massive upcoming IT/SEZ parks. The highest appreciating corridor for long-term investors.",
    highlights: ["Devanahalli", "Yelahanka", "Hebbal"],
  },
  {
    id: "east",
    name: "East Bangalore",
    subtitle: "The IT Powerhouse",
    x: "75%",
    y: "55%",
    roi: "10-12%",
    avgPrice: "₹10,500/sqft",
    description: "The established Silicon Valley of India. Exceptional rental yields and premium luxury developments.",
    highlights: ["Whitefield", "ORR", "Brookefield"],
  },
  {
    id: "south",
    name: "South Bangalore",
    subtitle: "Educational & Startup Hub",
    x: "60%",
    y: "85%",
    roi: "11-14%",
    avgPrice: "₹9,500/sqft",
    description: "A perfect blend of heritage and modern startup ecosystems. High demand for premium gated communities.",
    highlights: ["Sarjapur Road", "HSR Layout", "Electronic City"],
  },
  {
    id: "west",
    name: "West & Central",
    subtitle: "Heritage & Infrastructure",
    x: "25%",
    y: "60%",
    roi: "8-10%",
    avgPrice: "₹14,000/sqft",
    description: "Established neighborhoods with excellent connectivity via Metro and majestic heritage living.",
    highlights: ["Malleswaram", "Rajajinagar", "Yeshwanthpur"],
  },
];

export function LocalityMap() {
  const [activeNode, setActiveNode] = useState(corridors[0].id);

  const activeData = corridors.find((c) => c.id === activeNode)!;

  return (
    <section id="locality-map" className="py-32 px-6 relative overflow-hidden bg-dark">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label justify-center mb-5">Market Coverage</p>
          <h2 className="section-heading">
            Strategic Investment <span className="text-gradient-neon">Corridors</span>
          </h2>
          <p className="mt-6 text-white/50 max-w-xl mx-auto font-inter text-lg">
            We operate across Bangalore&apos;s highest-growth micro-markets. Explore our data-driven insights below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Abstract Map Visualization */}
          <div className="lg:col-span-7 relative h-[600px] w-full rounded-3xl overflow-hidden glass border border-cyan/10">
            {/* Grid & Radar Background */}
            <div className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: "linear-gradient(rgba(6,182,212,1) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,1) 1px,transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-cyan/5 rounded-full wa-pulse-ring pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-cyan/10 rounded-full wa-pulse-ring pointer-events-none" style={{ animationDelay: "-1s" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-cyan/20 rounded-full wa-pulse-ring pointer-events-none" style={{ animationDelay: "-2s" }} />

            {/* Connecting Lines (Abstract SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
              <path 
                d="M50% 20% L75% 55% L60% 85% L25% 60% Z" 
                fill="none" 
                stroke="#06b6d4" 
                strokeWidth="1" 
                strokeDasharray="4 4" 
              />
              <path 
                d="M50% 20% L60% 85%" 
                fill="none" 
                stroke="#a855f7" 
                strokeWidth="1" 
                strokeDasharray="4 4" 
              />
            </svg>

            {/* Nodes */}
            {corridors.map((c) => {
              const isActive = activeNode === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveNode(c.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group outline-none"
                  style={{ left: c.x, top: c.y }}
                >
                  {/* Pulse ring for active */}
                  {isActive && (
                    <motion.div
                      layoutId="active-ring"
                      className="absolute inset-0 -m-6 rounded-full border border-cyan bg-cyan/10 animate-pulse-ring"
                    />
                  )}
                  
                  {/* Node Dot */}
                  <div className={`relative z-10 w-4 h-4 rounded-full transition-all duration-300 ${
                    isActive ? "bg-cyan scale-125 shadow-[0_0_20px_#06b6d4]" : "bg-dark border border-cyan/40 group-hover:bg-cyan/20"
                  }`} />

                  {/* Label */}
                  <div className={`absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-300 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-40 -translate-y-2 group-hover:opacity-80"
                  }`}>
                    <div className="font-playfair font-bold text-white text-lg drop-shadow-md">{c.name}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="card-base bg-dark-surface/50 p-8 md:p-10"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan/20 to-purple/20 border border-cyan/30 flex items-center justify-center mb-6">
                  <span className="text-xl">📍</span>
                </div>
                
                <h3 className="font-playfair text-3xl font-bold text-white mb-2">{activeData.name}</h3>
                <p className="font-inter text-cyan tracking-[0.2em] uppercase text-xs font-bold mb-6">
                  {activeData.subtitle}
                </p>
                
                <p className="font-inter text-white/60 text-sm leading-relaxed mb-8">
                  {activeData.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="glass-subtle p-4 rounded-xl">
                    <p className="font-inter text-white/40 text-xs uppercase tracking-wider mb-1">Expected ROI</p>
                    <p className="font-playfair font-bold text-xl text-white">{activeData.roi}</p>
                  </div>
                  <div className="glass-subtle p-4 rounded-xl">
                    <p className="font-inter text-white/40 text-xs uppercase tracking-wider mb-1">Avg Price</p>
                    <p className="font-playfair font-bold text-xl text-white">{activeData.avgPrice}</p>
                  </div>
                </div>

                <div>
                  <p className="font-inter text-white/40 text-xs uppercase tracking-wider mb-3">Key Micro-Markets</p>
                  <div className="flex flex-wrap gap-2">
                    {activeData.highlights.map(h => (
                      <span key={h} className="px-3 py-1.5 rounded-md border border-white/5 bg-white/5 font-inter text-xs text-white/80">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
