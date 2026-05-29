"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const advantages = [
  {
    icon: "₹0",
    title: "Zero Brokerage",
    desc: "We are paid by the developers, meaning our expert advisory and end-to-end service is 100% free for you.",
  },
  {
    icon: "🚀",
    title: "Pre-Launch Access",
    desc: "Get exclusive allocations and introductory pricing before projects open to the general public.",
  },
  {
    icon: "⚖️",
    title: "Unbiased Advisory",
    desc: "Unlike a builder's sales team, we show you options across multiple developers to find what truly fits your needs.",
  },
  {
    icon: "📑",
    title: "End-to-End Support",
    desc: "From site visits and negotiation to RERA checks and home loan processing, we handle all the heavy lifting.",
  },
];

export function DiggajAdvantage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-dark">
      {/* Abstract Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-light/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="section-label justify-center mb-4">Why Choose Us</p>
          <h2 className="section-heading mb-6">
            The Diggaj <span className="text-gradient-neon">Advantage</span>
          </h2>
          <div className="neon-rule mx-auto" />
          <p className="section-subtext mx-auto mt-4">
            Skip the sales pitch. Work with a trusted partner who protects your interests, secures the best price, and simplifies the paperwork.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((adv, i) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className="glass p-8 rounded-2xl flex flex-col items-start group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 bg-cyan/10 border border-cyan/20 group-hover:border-cyan/50 transition-colors">
                {adv.icon}
              </div>
              <h3 className="font-playfair text-xl font-bold text-white mb-3">{adv.title}</h3>
              <p className="font-inter text-white/50 text-sm leading-relaxed">{adv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
