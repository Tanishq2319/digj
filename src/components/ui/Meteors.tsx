"use client";

import { useEffect, useState } from "react";

export function Meteors({ number = 20 }: { number?: number }) {
  const [meteors, setMeteors] = useState<number[]>([]);

  useEffect(() => {
    setMeteors(new Array(number).fill(0));
  }, [number]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {meteors.map((_, idx) => (
        <span
          key={idx}
          className="absolute h-0.5 w-0.5 rounded-[9999px] bg-cyan shadow-[0_0_0_1px_#ffffff10] rotate-[215deg] animate-meteor"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${Math.random() * 8 + 2}s`,
          }}
        >
          {/* Meteor Tail */}
          <div className="absolute top-1/2 -translate-y-[50%] w-[50px] h-[1px] bg-gradient-to-r from-cyan to-transparent" />
        </span>
      ))}
    </div>
  );
}
