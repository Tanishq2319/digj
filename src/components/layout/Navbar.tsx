"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { MagneticButton } from "@/components/ui/MagneticButton";

const navLinks = [
  { label: "Why Bangalore", href: "#why-bangalore" },
  { label: "Our Story", href: "#our-story" },
  { label: "Corridors", href: "#locality-map" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, menuOpen ? 400 : 0);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-dark-surface/85 backdrop-blur-2xl shadow-[0_1px_0_rgba(6,182,212,0.12)] shadow-black/30"
            : "py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-end gap-2.5 group">
            <div className="flex flex-col leading-none">
              <span
                className="font-playfair font-black tracking-[0.15em] text-gradient-neon"
                style={{ fontSize: "22px" }}
              >
                DIGGAJ
              </span>
              <span
                className="font-inter text-cyan/50 tracking-[0.4em] uppercase font-medium"
                style={{ fontSize: "8px", letterSpacing: "0.4em" }}
              >
                REALTY
              </span>
            </div>
            <div className="w-px h-8 bg-cyan/20 mx-1" />
            <span className="font-inter text-white/30 text-[10px] tracking-wider hidden sm:block pb-0.5">
              Bangalore&apos;s Premium Channel Partner
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => nav(link.href)}
                className="font-inter text-[12px] font-medium text-white/50 hover:text-cyan transition-colors duration-200 tracking-[0.05em] uppercase"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <MagneticButton
              onClick={() => nav("#contact")}
              className="btn-neon py-2.5 px-5 text-[11px]"
            >
              Free Consultation
            </MagneticButton>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="w-6 h-px bg-cyan block origin-center"
              transition={{ duration: 0.25 }}
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              className="w-4 h-px bg-cyan/60 block self-start"
              transition={{ duration: 0.25 }}
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="w-6 h-px bg-cyan block origin-center"
              transition={{ duration: 0.25 }}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-dark-surface"
          >
            {/* Grid bg */}
            <div className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: "linear-gradient(rgba(6,182,212,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,.8) 1px,transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />
            <div className="relative z-10 flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  onClick={() => nav(link.href)}
                  className="font-playfair text-3xl font-bold text-white hover:text-gradient-neon transition-all"
                >
                  {link.label}
                </motion.button>
              ))}
              <MagneticButton
                onClick={() => nav("#contact")}
                className="btn-neon mt-4"
              >
                Free Consultation
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
