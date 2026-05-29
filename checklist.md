DIGGAJ REALTY — NEW WEBSITE BUILD PROMPT
Reference site: diggajrealty.com (channel partner, Bangalore real estate)
Build a fresh, world-class scrollytelling real estate website. Use the checklist below.

## Project Setup & Tech Stack
- [ ] Use Next.js 14 (App Router) + TypeScript as the framework tech
- [ ] Style with Tailwind CSS + shadcn/ui for component primitives
- [ ] Use GSAP (GreenSock) for all scroll-driven animations and timelines animation
- [ ] Use Framer Motion for React component entrance animations and micro-interactions animation
- [ ] Integrate Lenis for buttery smooth scroll momentum across the page
- [ ] Use Three.js (via React Three Fiber) for the 3D building hero section must-have
- [ ] Deploy on Vercel with edge functions for the contact/lead form API

## Hero Section — Scrollytelling Entry
- [ ] Full-screen hero with a 3D animated city skyline / building rendered in Three.js that rotates slowly on load must-have
- [ ] Headline: "Find Your Place in Bangalore's Skyline" — large cinematic serif font, letter-by-letter reveal animation
- [ ] On scroll, the 3D building grows/zooms as if the user is flying into the city — GSAP ScrollTrigger pin + scrub animation
- [ ] Floating animated stats counter (0 → 500+ Projects, 0 → 1200+ Happy Customers, 0 → ₹200Cr+ Sold) triggered on scroll into view
- [ ] Subtle particle/dot field background behind the 3D scene for depth (use tsParticles or hand-coded canvas)

## Scrollytelling Story Sections
- [ ] Section: "Why Bangalore" — horizontal scroll panel that sweeps through East BLR neighborhoods (Sarjapur, Whitefield, HSR) with animated map pins and location cards must-have
- [ ] Section: "Our Story" — vertical timeline with GSAP path-draw animation (a line draws itself as user scrolls, revealing milestones: Founded 2023 → 500+ clients → ₹200Cr sold)
- [ ] Section: "Buying Made Simple" — numbered steps that animate in one by one on scroll (Search → Visit → Legal → Move In) with illustrated icons and micro-animations
- [ ] Each scroll section should be pinned with ScrollTrigger so content plays out while scroll position holds, then unpins to continue
- [ ] Use split-text animations (GSAP SplitText or custom) for all section headings — words slide up from below on enter

## Properties Showcase
- [ ] Build a horizontal scroll property carousel — cards slide in from the right as user scrolls vertically (GSAP horizontal scroll panel) must-have
- [ ] Each property card: full-bleed image, name, location badge, BHK options, price — with a hover 3D tilt effect (CSS perspective transform)
- [ ] Include all 7 current listings: Myhna Vistara, DSR Evoq, DSR The Address, NVT Wonderful World, Nikoo Homes, Abhee New Dimension, Sobha Town Park
- [ ] Filter tabs (All / Apartments / Villas / Plots) with animated underline indicator and card re-sort using Framer Motion layout animations
- [ ] Each card has a "Get Price" CTA that opens a modal with a lead form (name, phone, budget) — animate modal entry with spring physics

## Design & Visual Identity
- [ ] Color palette: deep navy #0A1628 + gold accent #C9A84C + clean white — luxury real estate feel must-have
- [ ] Typography: Playfair Display (serif, headings) + Inter (body) — loaded via Google Fonts
- [ ] All images should be lazy-loaded with a blur-up placeholder reveal animation (Next.js Image with blurDataURL)
- [ ] Use a dark navbar that becomes transparent over the hero, then turns frosted-glass (backdrop-blur) on scroll
- [ ] Add a custom animated cursor — a gold dot that expands into a circle on hovering cards/CTAs
- [ ] Section dividers: use SVG wave or angular cuts between sections instead of flat horizontal lines

## Interactive Features
- [ ] EMI Calculator — interactive slider-based tool (loan amount, tenure, interest rate) with animated number morphing output must-have
- [ ] Locality Map — embed Mapbox GL JS (or Google Maps) with custom styled dark map + animated property pins that pulse
- [ ] Testimonials — auto-playing marquee strip of client reviews (infinite horizontal scroll, CSS animation) with star ratings
- [ ] Gallery — masonry grid with Framer Motion lightbox on click; images load with staggered fade-in
- [ ] Floating WhatsApp CTA button (bottom-right) with a pulse animation ring and a chat bubble tooltip on hover

## Performance, SEO & Lead Capture
- [ ] Target Lighthouse score 90+ — use Next.js Image optimization, font preloading, and dynamic imports for heavy libs (Three.js, GSAP)
- [ ] SEO: add structured data (JSON-LD for RealEstateAgent + LocalBusiness schema), meta tags per page, Open Graph images
- [ ] Lead form → send to email via Resend API (or Nodemailer) + store in a Google Sheet via Google Sheets API
- [ ] Integrate Google Analytics 4 + Meta Pixel for lead tracking
- [ ] RERA disclaimer section in the footer (use existing text from current site) — legally required must-have
- [ ] All animations should respect prefers-reduced-motion — disable GSAP + Framer Motion animations for accessibility
- [ ] Mobile-first responsive — hamburger menu with a full-screen overlay nav (Framer Motion slide-in) for mobile

