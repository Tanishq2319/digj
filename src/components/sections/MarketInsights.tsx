"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export function MarketInsights() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-dark">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#06b6d4 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left text */}
        <div className="max-w-xl">
          <p className="section-label mb-4">Data-Driven Advisory</p>
          <h2 className="section-heading mb-6">
            Invest with <span className="text-gradient-neon">Confidence</span>
          </h2>
          <div className="neon-rule" />
          <p className="section-subtext mt-6 mb-8">
            The Bangalore real estate market is booming, but not all micro-markets yield the same returns. Our team analyzes infrastructural developments, upcoming metro lines, and historical appreciation data to pinpoint the exact projects that guarantee high ROI and rental yields.
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              "Micro-market ROI analysis",
              "Comparative developer track records",
              "Future infrastructure impact forecasting"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-inter text-white/70">
                <span className="w-5 h-5 rounded-full bg-cyan/20 text-cyan flex items-center justify-center text-xs">✓</span>
                {item}
              </li>
            ))}
          </ul>
          
          <button onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })} className="btn-neon">
            Get Our Market Report
          </button>
        </div>

        {/* Right abstract chart */}
        <div ref={ref} className="relative h-[400px] lg:h-[500px] w-full glass rounded-3xl p-8 flex flex-col justify-end overflow-hidden group">
          {/* Decorative glowing background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/10 blur-[80px] rounded-full" />
          
          {/* Chart Header */}
          <div className="absolute top-8 left-8">
            <p className="font-inter text-xs text-white/40 tracking-widest uppercase mb-1">Avg Appreciation</p>
            <p className="font-playfair text-3xl font-bold text-white">East Bangalore</p>
          </div>

          {/* Animated Bar Chart */}
          <div className="flex items-end justify-between w-full h-[60%] gap-4 relative z-10">
            {[
              { year: "2021", height: "30%" },
              { year: "2022", height: "45%" },
              { year: "2023", height: "65%" },
              { year: "2024", height: "85%" },
              { year: "2025", height: "100%", active: true }
            ].map((bar, i) => (
              <div key={bar.year} className="flex flex-col items-center flex-1 gap-4">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={inView ? { height: bar.height } : {}}
                  transition={{ duration: 1, delay: 0.2 + (i * 0.1), ease: "easeOut" }}
                  className={`w-full rounded-t-sm relative overflow-hidden ${bar.active ? 'bg-cyan' : 'bg-white/10'}`}
                >
                  {bar.active && (
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/30" />
                  )}
                </motion.div>
                <span className={`font-inter text-xs font-semibold ${bar.active ? 'text-cyan' : 'text-white/40'}`}>
                  {bar.year}
                </span>
              </div>
            ))}
          </div>

          {/* Connecting line (abstract) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <motion.path 
              d="M 50,300 Q 150,250 250,200 T 500,100" 
              fill="none" 
              stroke="rgba(168,85,247,0.5)" 
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
