import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { DeveloperPartnerships } from "@/components/sections/DeveloperPartnerships";
import { DiggajAdvantage } from "@/components/sections/DiggajAdvantage";
import { MarketInsights } from "@/components/sections/MarketInsights";
import { LocalityMap } from "@/components/tools/LocalityMap";
import { SplashScreen } from "@/components/ui/SplashScreen";
import { WhyBangalore } from "@/components/sections/WhyBangalore";
import { BuyingProcess } from "@/components/sections/BuyingProcess";
import { OurStory } from "@/components/sections/OurStory";
import { ContactSection } from "@/components/sections/ContactSection";
import { TestimonialsMarquee } from "@/components/ui/TestimonialsMarquee";
import { Gallery } from "@/components/ui/Gallery";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] selection:bg-cyan-500/30">
      <SplashScreen />
      <Navbar />
      
      {/* 1. Impactful Hero */}
      <HeroSection />

      {/* 2. Channel Partner Core */}
      <DeveloperPartnerships />
      <DiggajAdvantage />

      {/* 3. Expertise & Deep Dive */}
      <MarketInsights />
      <WhyBangalore />
      <LocalityMap />
      
      {/* 4. Trust & Story */}
      <OurStory />
      <BuyingProcess />
      
      {/* 5. Proof & Visuals */}
      <Gallery />
      <TestimonialsMarquee />
      
      {/* 6. Utility & Conversion */}
      <ContactSection />

      <Footer />
      <WhatsAppCTA />
    </main>
  );
}
