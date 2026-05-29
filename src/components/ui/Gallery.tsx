"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const galleryImages = [
  { src: "/images/myhna_vistara.png", alt: "Myhna Vistara", span: "col-span-1 row-span-2" },
  { src: "/images/dsr_evoq.png", alt: "DSR Evoq", span: "col-span-1" },
  { src: "/images/dsr_the_address.png", alt: "DSR The Address", span: "col-span-1" },
  { src: "/images/nvt_wonderful_world.png", alt: "NVT Wonderful World", span: "col-span-1" },
  { src: "/images/nikoo_homes.png", alt: "Nikoo Homes", span: "col-span-1 row-span-2" },
  { src: "/images/abhee_new_dimension.png", alt: "Abhee New Dimension", span: "col-span-1" },
  { src: "/images/sobha_town_park.png", alt: "Sobha Town Park", span: "col-span-1" },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="gallery" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-subheading">Visual Tour</p>
          <div className="gold-line mx-auto" />
          <h2 className="section-heading">
            Property <span className="text-gradient-gold">Gallery</span>
          </h2>
        </div>

        {/* Masonry grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: "repeat(3, 1fr)",
            gridAutoRows: "200px",
          }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              className={`relative rounded-xl overflow-hidden cursor-none group ${img.span}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              onClick={() => setLightbox(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-navy/90 to-transparent">
                <p className="text-white/70 text-xs">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: "rgba(5,10,20,0.95)" }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="relative max-w-4xl w-full aspect-video rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <button
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-navy/80 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                onClick={() => setLightbox(null)}
              >
                ✕
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-navy/90 to-transparent">
                <p className="font-playfair text-white text-lg">{lightbox.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
