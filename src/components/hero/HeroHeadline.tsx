"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const headline1 = "Find Your Place";
const headline2 = "in Bangalore's";
const headline3 = "Skyline";

export function HeroHeadline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = el.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { opacity: 0, y: 80, rotateX: -40, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.03,
        ease: "back.out(1.4)", // Bouncy playful entrance
        delay: 2.2, // Wait for shutter to open
      }
    );
  }, []);

  const toChars = (text: string, accent = false) =>
    text.split("").map((ch, i) =>
      ch === " " ? (
        <span key={i} className="char inline-block" style={{ opacity: 0 }}>&nbsp;</span>
      ) : (
        <span
          key={i}
          className={`char inline-block ${accent ? "text-gradient-neon drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" : ""}`}
          style={{ opacity: 0, transformOrigin: "bottom center", display: "inline-block" }}
        >
          {ch}
        </span>
      )
    );

  return (
    <div ref={ref} className="text-center relative z-10" style={{ perspective: "1000px" }}>
      {/* Line 1 */}
      <div
        className="font-playfair font-black text-white block drop-shadow-2xl"
        style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}
      >
        {toChars(headline1)}
      </div>

      {/* Line 2 */}
      <div
        className="font-playfair font-black text-white block drop-shadow-2xl"
        style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}
      >
        {toChars(headline2)}
      </div>

      {/* Line 3 — neon accent */}
      <div
        className="font-playfair font-black block"
        style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}
      >
        {toChars(headline3, true)}
      </div>

      {/* Tagline */}
      <p
        className="mt-6 font-inter text-white/60 mx-auto drop-shadow-md"
        style={{
          fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
          maxWidth: "460px",
          lineHeight: 1.7,
          opacity: 0,
          animation: "fadeUp 0.8s ease 3.2s forwards",
        }}
      >
        500+ families. 7 premium projects. ₹200Cr+ sold. 
        Honest advice, zero pressure.
      </p>

      {/* CTA Row */}
      <div
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
        style={{ opacity: 0, animation: "fadeUp 0.8s ease 3.4s forwards" }}
      >
        <button
          onClick={() => document.querySelector("#properties")?.scrollIntoView({ behavior: "smooth" })}
          className="btn-neon"
        >
          Explore Properties
        </button>
        <button
          onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          className="btn-outline-neon"
        >
          Talk to an Expert
        </button>
      </div>
    </div>
  );
}
