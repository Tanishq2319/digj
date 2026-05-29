"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SplashScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Lock scroll while splash screen is active
    document.body.style.overflow = "hidden";
    
    // Unmount after animation completes
    const timer = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 2800); // Wait a bit longer to enjoy the shutter effect

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[100] flex flex-col pointer-events-none">
          {/* Top Half */}
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: "-100%" }}
            exit={{ y: "-100%" }}
            transition={{ delay: 1.4, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="flex-1 flex items-end justify-center overflow-hidden"
            style={{ backgroundColor: "#ffffff" }}
          >
            <span 
              className="font-playfair font-black tracking-[0.1em] text-black select-none"
              style={{ fontSize: "clamp(3rem, 10vw, 8rem)", lineHeight: 0.9, transform: "translateY(30%)" }}
            >
              DIGGAJ
            </span>
          </motion.div>

          {/* Bottom Half */}
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: "100%" }}
            exit={{ y: "100%" }}
            transition={{ delay: 1.4, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="flex-1 flex items-start justify-center overflow-hidden"
            style={{ backgroundColor: "#ffffff" }}
          >
            <span 
              className="font-playfair font-black tracking-[0.1em] text-cyan select-none"
              style={{ fontSize: "clamp(3rem, 10vw, 8rem)", lineHeight: 0.9, transform: "translateY(-30%)" }}
            >
              REALTY
            </span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
