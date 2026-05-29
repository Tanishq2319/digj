"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const steps = [
  {
    n: "01",
    title: "Discovery & Strategy",
    desc: "We analyze your investment goals, budget, and lifestyle requirements to build a personalized property strategy.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="16" cy="16" r="9.5" stroke="#06b6d4" strokeWidth="1.5"/>
        <path d="M23 23L31 31" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12.5 16h7M16 12.5v7" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: "02",
    title: "Exclusive Site Tours",
    desc: "Our consultants accompany you to shortlisted premium developments, providing unbiased on-ground insights.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="7" y="15" width="22" height="16" rx="2" stroke="#a855f7" strokeWidth="1.5"/>
        <path d="M13 15v-4a5 5 0 0110 0v4" stroke="#a855f7" strokeWidth="1.5"/>
        <circle cx="18" cy="23" r="3" stroke="#a855f7" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    n: "03",
    title: "Legal & Negotiation",
    desc: "We leverage our developer partnerships to secure the best pricing, while our legal team vets all documentation.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="7" y="5" width="22" height="26" rx="2" stroke="#06b6d4" strokeWidth="1.5"/>
        <path d="M12 13h12M12 18h12M12 23h7" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M22 26l3 3 5-5" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    n: "04",
    title: "Seamless Handover",
    desc: "From final registration to receiving the keys, we manage the entire backend process effortlessly.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M6 18L18 6l12 12" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="11" y="18" width="14" height="13" rx="1" stroke="#a855f7" strokeWidth="1.5"/>
        <rect x="15.5" y="24" width="5" height="7" rx="0.5" stroke="#a855f7" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

export function BuyingProcess() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="buying-process" className="py-32 px-6 relative overflow-hidden bg-dark">
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle, #06b6d4 1px, transparent 1px)", backgroundSize: "44px 44px" }} />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <p className="section-label justify-center mb-5">Our Methodology</p>
          <h2 className="section-heading">
            The Consultation <span className="text-gradient-neon">Process</span>
          </h2>
          <div className="neon-rule mx-auto" />
          <p className="section-subtext mx-auto mt-2 text-center">
            A structured, data-driven approach to finding and securing your perfect property.
          </p>
        </div>

        {/* Steps */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Connector */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.3) 20%, rgba(168,85,247,0.3) 80%, transparent)" }} />

          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12, ease: "easeOut" }}
              className="relative group flex flex-col items-start p-6 rounded-2xl transition-all duration-300 card-base"
            >
              {/* Number */}
              <span className="font-playfair font-black text-white/[0.04] absolute top-3 right-4 select-none"
                style={{ fontSize: "4.5rem", lineHeight: 1 }}>
                {s.n}
              </span>

              {/* Icon box */}
              <div className="mb-5 p-3 rounded-xl inline-flex bg-white/[0.02] border border-white/10 group-hover:border-cyan/30 transition-colors">
                {s.icon}
              </div>

              <h3 className="font-playfair text-xl font-bold text-white mb-2">{s.title}</h3>
              <p className="font-inter text-white/40 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
