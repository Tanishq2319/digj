"use client";

const testimonials = [
  { name: "Aditya Menon", role: "IT Professional, Whitefield", rating: 5, text: "Diggaj made my first home purchase incredibly smooth. Transparent, patient, and got me the best deal on my 3BHK without charging any brokerage." },
  { name: "Priya & Rahul Sharma", role: "Young Family, Sarjapur", rating: 5, text: "Their market insights are unmatched. They showed us data on why one micro-market was better than another, saving us from a bad investment." },
  { name: "Dr. Kavitha Reddy", role: "Doctor, HSR Layout", rating: 5, text: "Professional, trustworthy, always available. They handled all the legal vetting for my new apartment. Couldn't ask for more." },
  { name: "Suresh Nair", role: "NRI Investor, Dubai", rating: 5, text: "Managing investment from abroad felt impossible until Diggaj handled everything end-to-end. Their pre-launch access got me a great price." },
  { name: "Ananya & Vikram Joshi", role: "Newlyweds, Thanisandra", rating: 5, text: "They found us a starter home near tech parks and closed in 3 weeks. Absolutely incredible advisory service!" },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill={i < n ? "#06b6d4" : "rgba(255,255,255,0.1)"}>
          <path d="M6 1l1.5 3 3.3.5-2.4 2.3.6 3.3L6 8.6l-3 1.5.6-3.3L1.2 4.5l3.3-.5z"/>
        </svg>
      ))}
    </div>
  );
}

function Card({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="flex-shrink-0 w-80 p-6 rounded-2xl mx-3 flex flex-col gap-5 card-base group hover:border-cyan/30 transition-colors" >
      <Stars n={t.rating} />
      <p className="font-inter text-white/60 text-sm leading-relaxed flex-1">
        &ldquo;{t.text}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
        <div className="w-9 h-9 rounded-full flex items-center justify-center font-playfair font-bold text-dark text-sm flex-shrink-0 bg-gradient-to-br from-cyan to-purple">
          {t.name[0]}
        </div>
        <div>
          <p className="font-inter text-white text-xs font-semibold">{t.name}</p>
          <p className="font-inter text-white/30 text-[10px]">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsMarquee() {
  const doubled = [...testimonials, ...testimonials];
  return (
    <section className="py-24 overflow-hidden relative bg-dark-surface">
      {/* Header */}
      <div className="text-center mb-14 px-6 relative z-10">
        <p className="section-label justify-center mb-5">Client Success Stories</p>
        <h2 className="section-heading">
          Trusted by <span className="text-gradient-neon">500+ Families</span>
        </h2>
        <div className="neon-rule mx-auto" />
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none bg-gradient-to-r from-dark-surface to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none bg-gradient-to-l from-dark-surface to-transparent" />
        
        <div className="marquee-track pb-4 pt-2">
          {doubled.map((t, i) => <Card key={i} t={t} />)}
        </div>
      </div>
    </section>
  );
}
