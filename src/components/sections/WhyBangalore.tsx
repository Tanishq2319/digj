"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const neighborhoods = [
  {
    name: "Whitefield",
    tagline: "Tech Hub & Premium Living",
    description: "Home to major IT parks, seamless metro connectivity, and a thriving social scene. Perfect for tech professionals seeking walk-to-work convenience.",
    highlight: "15% YoY Growth"
  },
  {
    name: "Sarjapur Road",
    tagline: "The Rising Corridor",
    description: "South Bangalore's fastest-growing corridor with top schools, hospitals, and massive upcoming infrastructure investments.",
    highlight: "High Rental Yields"
  },
  {
    name: "North Bangalore",
    tagline: "The Future Metropolis",
    description: "Driven by the airport expansion and upcoming tech parks, North Bangalore offers the highest capital appreciation potential.",
    highlight: "Top Appreciation"
  }
];

export function WhyBangalore() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="why-bangalore" className="relative py-32 px-6 overflow-hidden bg-dark-surface">
      {/* Decorative large text */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 font-playfair font-black text-white/[0.015] select-none pointer-events-none"
        style={{ fontSize: "clamp(8rem, 18vw, 18rem)", lineHeight: 1, whiteSpace: "nowrap" }}>
        GROWTH
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="max-w-xl mb-20">
          <p className="section-label mb-5">Micro-Market Analysis</p>
          <h2 className="section-heading">
            Targeting <span className="text-gradient-neon">Growth Corridors</span>
          </h2>
          <div className="neon-rule" />
          <p className="section-subtext mt-2">
            We don't just sell homes; we analyze data to pinpoint micro-markets with the highest appreciation and rental yields.
          </p>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {neighborhoods.map((hood, i) => (
            <motion.div
              key={hood.name}
              initial={{ opacity: 0, y: 48 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="card-base overflow-hidden group"
            >
              {/* Top illustration area */}
              <div className="relative h-44 flex items-center justify-center overflow-hidden bg-dark">
                {/* Animated grid */}
                <div className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage: "linear-gradient(#06b6d4 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }} />
                {/* Circle rings */}
                <div className="absolute w-32 h-32 rounded-full border border-cyan/10 group-hover:border-purple/30 transition-colors duration-500" />
                <div className="absolute w-20 h-20 rounded-full border border-cyan/20 group-hover:border-purple/50 transition-colors duration-500" />
                {/* Map pin */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  className="relative z-10"
                >
                  <svg width="32" height="42" viewBox="0 0 32 42" fill="none">
                    <path d="M16 0C7.163 0 0 7.163 0 16c0 11 16 26 16 26S32 27 32 16C32 7.163 24.837 0 16 0z"
                      fill="#a855f7" fillOpacity="0.9" />
                    <circle cx="16" cy="16" r="6" fill="#030712" />
                  </svg>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6 bg-dark-surface/50">
                <div className="mb-1">
                  <span className="font-inter text-[9px] text-cyan tracking-[0.25em] uppercase font-semibold">
                    {hood.tagline}
                  </span>
                </div>
                <h3 className="font-playfair text-2xl font-bold text-white mb-3">{hood.name}</h3>
                <p className="font-inter text-white/40 text-sm leading-relaxed mb-5">{hood.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="font-inter text-[9px] text-white/30 uppercase tracking-widest">Key Metric</span>
                  <span className="font-inter text-cyan font-semibold text-sm">{hood.highlight}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
