"use client";

export function Footer() {
  const nav = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden bg-dark"
      style={{ borderTop: "1px solid rgba(6,182,212,0.15)" }}>
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#06b6d4 1px,transparent 1px),linear-gradient(90deg,#06b6d4 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="mb-5">
              <div className="font-playfair font-black text-gradient-neon tracking-[0.15em]" style={{ fontSize: "26px" }}>DIGGAJ</div>
              <div className="font-inter text-cyan/40 tracking-[0.4em] uppercase" style={{ fontSize: "8px" }}>REALTY</div>
            </div>
            <p className="font-inter text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Bangalore&apos;s premier real estate channel partner.
              Data-driven advisory, zero brokerage, and exclusive access to the city's finest developments.
            </p>
            <div className="flex gap-3">
              {["FB", "IG", "LI", "YT"].map((s) => (
                <a key={s} href="#" className="w-8 h-8 rounded-lg flex items-center justify-center font-inter font-bold text-[10px] transition-all bg-cyan/5 border border-cyan/10 text-cyan/50 hover:bg-cyan/10 hover:text-cyan hover:border-cyan/30">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="font-inter text-[9px] font-bold text-cyan/60 tracking-[0.25em] uppercase mb-5">Navigation</h4>
            <ul className="space-y-3">
              {["Why Bangalore", "Our Story", "Locality Map", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => nav(`#${item.toLowerCase().replace(/ /g, "-")}`)}
                    className="font-inter text-white/40 text-sm hover:text-cyan transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="font-inter text-[9px] font-bold text-cyan/60 tracking-[0.25em] uppercase mb-5">Get in Touch</h4>
            <ul className="space-y-3">
              {[
                { e: "📍", v: "Bangalore, Karnataka, India" },
                { e: "📞", v: "+91 99999 99999" },
                { e: "✉️", v: "advisory@diggajrealty.com" },
                { e: "💬", v: "Chat on WhatsApp" },
              ].map((c) => (
                <li key={c.v} className="flex items-center gap-2.5">
                  <span className="text-sm">{c.e}</span>
                  <span className="font-inter text-white/40 text-sm">{c.v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8 border-t border-white/5">
          <p className="font-inter text-white/20 text-xs">© {new Date().getFullYear()} Diggaj Realty. All rights reserved.</p>
          <p className="font-inter text-white/15 text-[10px] text-center md:text-right max-w-md">
            Diggaj Realty is an official channel partner for select developers. Subject to terms & conditions.
          </p>
        </div>
      </div>
    </footer>
  );
}
