"use client";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { gsap } from "gsap";

const stats = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 1200, suffix: "+", label: "Happy Families" },
  { value: 200, prefix: "₹", suffix: "Cr+", label: "Total Sales Value" },
];

function Counter({
  value, prefix = "", suffix = "", label, delay = 0,
}: { value: number; prefix?: string; suffix?: string; label: string; delay?: number }) {
  const numRef = useRef<HTMLSpanElement>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (!inView || !numRef.current) return;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: value, duration: 2.2, delay, ease: "power3.out",
      onUpdate() { if (numRef.current) numRef.current.textContent = `${prefix}${Math.round(obj.v)}${suffix}`; },
    });
  }, [inView, value, prefix, suffix, delay]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span ref={numRef} className="font-playfair font-black text-gradient-gold"
        style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
        {prefix}0{suffix}
      </span>
      <span className="font-inter text-white/35 text-xs tracking-widest uppercase">{label}</span>
    </div>
  );
}

export function StatsCounter() {
  return (
    <div className="w-full max-w-2xl mx-auto mt-16 px-4">
      <div
        className="grid grid-cols-3 gap-4 py-8 px-6 rounded-2xl"
        style={{
          background: "rgba(6,13,26,0.7)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(201,168,76,0.12)",
          boxShadow: "0 0 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(201,168,76,0.08)",
        }}
      >
        {stats.map((s, i) => (
          <Counter key={s.label} {...s} delay={i * 0.2} />
        ))}
      </div>
    </div>
  );
}
