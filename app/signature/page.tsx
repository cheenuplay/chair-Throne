"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";

// ── Cursor Glow ──────────────────────────────────────────────────────────────
function CursorGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 80, damping: 20 });
  const sy = useSpring(y, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      style={{ left: sx, top: sy }}
      className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2"
    >
      <div className="h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.07)_0%,transparent_70%)] blur-2xl" />
    </motion.div>
  );
}

// ── Fade-In on scroll ─────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Story line ────────────────────────────────────────────────────────────────
function StoryLine({ text, delay }: { text: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      className="font-display text-4xl font-light tracking-tight text-white/90 md:text-6xl lg:text-7xl"
    >
      {text}
    </motion.p>
  );
}

// ── Feature Card ──────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-sm"
    >
      {/* Gold corner accent */}
      <div className="absolute right-0 top-0 h-px w-16 bg-gradient-to-l from-[#D4AF37]/60 to-transparent" />
      <div className="absolute right-0 top-0 h-16 w-px bg-gradient-to-b from-[#D4AF37]/60 to-transparent" />

      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#D4AF37]">
        {icon}
      </div>
      <h3 className="mb-3 font-display text-xl font-light tracking-wide text-white">{title}</h3>
      <p className="font-body text-sm leading-relaxed text-white/40">{desc}</p>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/0 transition-all duration-500 group-hover:from-[#D4AF37]/[0.03] group-hover:to-transparent" />
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function SignaturePage() {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Split section refs
  const splitRef = useRef(null);
  const splitInView = useInView(splitRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* ── Global Styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Raleway:wght@200;300;400;500&display=swap');

        :root {
          --gold: #D4AF37;
          --gold-light: #E8CC6B;
          --gold-dim: rgba(212,175,55,0.15);
        }

        *, *::before, *::after { box-sizing: border-box; }

        html { scroll-behavior: smooth; }

        body {
          margin: 0;
          background: #050505;
          color: white;
          overflow-x: hidden;
        }

        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body    { font-family: 'Raleway', sans-serif; }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: rgba(212,175,55,0.3); border-radius: 2px; }

        /* Gold divider */
        .gold-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent);
        }
      `}</style>

      <div ref={containerRef} className="relative bg-[#050505]">
        <CursorGlow />

        {/* ── Noise Texture Overlay ── */}
        <div
          className="pointer-events-none fixed inset-0 z-10 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* ════════════════════════════════════════════════════════════
            HERO
        ════════════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="font-body relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
        >
          {/* Background radial */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
          </div>

          {/* Nav */}
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-body absolute left-0 right-0 top-0 flex items-center justify-between px-10 py-7"
          >
            <span className="font-display text-xl font-light tracking-[0.3em] text-white/80">THRONE</span>
            <div className="flex items-center gap-8 text-xs tracking-[0.2em] text-white/30">
              <span className="cursor-pointer transition-colors hover:text-white/70">CRAFT</span>
              <span className="cursor-pointer transition-colors hover:text-white/70">STORY</span>
              <span className="cursor-pointer transition-colors hover:text-white/70">ATELIER</span>
            </div>
          </motion.nav>

          {/* Hero content */}
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
            className="flex flex-col items-center text-center"
          >
            {/* Chair Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={mounted ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative mb-10"
            >
              {/* Floating animation */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* Soft silver rim glow behind the chair */}
                <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_60%_70%_at_50%_55%,rgba(180,180,200,0.10)_0%,transparent_70%)] blur-xl" />

                <Image
                  src="/chair.png"
                  alt="Signature Throne Chair"
                  width={420}
                  height={520}
                  priority
                  className="relative z-10 select-none drop-shadow-[0_0_60px_rgba(180,180,220,0.15)]"
                  style={{ objectFit: "contain" }}
                />
              </motion.div>

              {/* Glow beneath chair */}
              <div className="pointer-events-none absolute -bottom-4 left-1/2 h-16 w-56 -translate-x-1/2 rounded-full bg-white/[0.04] blur-2xl" />
              {/* Gold ground reflection */}
              <div className="pointer-events-none absolute -bottom-6 left-1/2 h-8 w-40 -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.06] blur-xl" />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 font-body text-xs tracking-[0.4em] text-[#D4AF37]/70"
            >
              THRONE COLLECTION · 2025
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mb-4 text-7xl font-light tracking-tight text-white md:text-8xl lg:text-9xl"
            >
              Signature Throne
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1, ease: "easeOut" }}
              className="font-body text-base tracking-[0.35em] text-white/35"
            >
              Built for those who lead.
            </motion.p>

            {/* Scroll hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.5 }}
              className="mt-16 flex flex-col items-center gap-2"
            >
              <span className="font-body text-[10px] tracking-[0.3em] text-white/20">SCROLL</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-6 w-px bg-gradient-to-b from-white/20 to-transparent"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            STORY SECTION
        ════════════════════════════════════════════════════════════ */}
        <section className="relative py-40 px-8 md:px-16 lg:px-28">
          <div className="gold-line mb-20" />

          <div className="mx-auto max-w-5xl space-y-12">
            <FadeIn delay={0}>
              <p className="font-body mb-8 text-xs tracking-[0.4em] text-[#D4AF37]/50">THE PHILOSOPHY</p>
            </FadeIn>
            <StoryLine text="Every curve is intentional." delay={0.1} />
            <StoryLine text="Every detail engineered." delay={0.2} />
            <StoryLine text="Every seat, a statement." delay={0.3} />
          </div>

          {/* Ambient glow */}
          <div className="pointer-events-none absolute left-0 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[#D4AF37]/[0.03] blur-[120px]" />
        </section>

        {/* ════════════════════════════════════════════════════════════
            SPLIT SECTION
        ════════════════════════════════════════════════════════════ */}
        <section ref={splitRef} className="relative min-h-screen px-8 py-28 md:px-16 lg:px-20">
          <div className="gold-line mb-20" />

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={splitInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.05] bg-[#0d0d0d]" style={{ aspectRatio: "4/5" }}>
                {/* Simulated luxury material swatch */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1410] via-[#0e0c09] to-[#050505]" />
                <div className="absolute inset-0 opacity-30" style={{
                  backgroundImage: `repeating-linear-gradient(45deg, rgba(212,175,55,0.03) 0px, rgba(212,175,55,0.03) 1px, transparent 1px, transparent 10px)`
                }} />

                {/* Real chair image in split panel */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="relative px-6 py-8"
                  >
                    {/* Subtle glow behind */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(180,180,200,0.07)_0%,transparent_70%)] blur-lg" />
                    <Image
                      src="/chair.png"
                      alt="Signature Throne — Detail"
                      width={280}
                      height={340}
                      className="relative z-10 select-none drop-shadow-[0_0_40px_rgba(180,180,220,0.12)]"
                      style={{ objectFit: "contain" }}
                    />
                  </motion.div>
                </div>

                {/* Material label */}
                <div className="absolute bottom-6 left-6">
                  <p className="font-body text-[10px] tracking-[0.3em] text-[#D4AF37]/50">ITALIAN FULL-GRAIN LEATHER</p>
                </div>
              </div>

              {/* Gold accent border */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl border border-[#D4AF37]/[0.08]" />
            </motion.div>

            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={splitInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="space-y-8 lg:pl-8"
            >
              <p className="font-body text-xs tracking-[0.4em] text-[#D4AF37]/50">MATERIAL EXCELLENCE</p>

              <h2 className="font-display text-5xl font-light leading-tight tracking-tight text-white md:text-6xl">
                Crafted from<br />
                <em className="text-[#D4AF37]/80 not-italic">living material.</em>
              </h2>

              <div className="h-px w-12 bg-gradient-to-r from-[#D4AF37]/40 to-transparent" />

              <p className="font-body text-sm leading-8 text-white/35">
                Sourced from the finest Italian tanneries, each hide is hand-selected
                for grain, texture, and weight. Our master craftsmen spend over 200 hours
                on a single chair — no automation, no compromise.
              </p>

              <div className="space-y-4 pt-4">
                {["Italian Full-Grain Leather", "Hand-carved Walnut Frame", "Aerospace-grade Titanium Joints", "200+ Hours of Craftsmanship"].map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className="h-px w-6 bg-[#D4AF37]/40" />
                    <span className="font-body text-xs tracking-[0.2em] text-white/40">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            FEATURES SECTION
        ════════════════════════════════════════════════════════════ */}
        <section className="relative py-32 px-8 md:px-16 lg:px-24">
          <div className="gold-line mb-24" />

          <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
            <p className="font-body mb-4 text-xs tracking-[0.4em] text-[#D4AF37]/50">WHY THRONE</p>
            <h2 className="font-display text-5xl font-light tracking-tight text-white md:text-6xl">
              Where art meets<br />engineering.
            </h2>
          </FadeIn>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            <FadeIn delay={0.1}>
              <FeatureCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                }
                title="Ergonomic Perfection"
                desc="Engineered with biomechanical precision. Every angle calibrated to support the human spine through 12-hour sessions."
              />
            </FadeIn>

            <FadeIn delay={0.2}>
              <FeatureCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                }
                title="Premium Materials"
                desc="Italian full-grain leather. Hand-carved walnut. Aerospace titanium. Only materials that age into something magnificent."
              />
            </FadeIn>

            <FadeIn delay={0.3}>
              <FeatureCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                }
                title="Iconic Design"
                desc="Designed by Luca Ferretti in Milan. A silhouette that commands a room. Recognizable in any decade, timeless by intent."
              />
            </FadeIn>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            PRICING SECTION
        ════════════════════════════════════════════════════════════ */}
        <section className="relative py-40 px-8 text-center">
          <div className="gold-line mb-24" />

          {/* Background orb */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/[0.04] blur-[100px]" />

          <FadeIn>
            <p className="font-body mb-6 text-xs tracking-[0.5em] text-[#D4AF37]/50">INVESTMENT</p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="font-display relative inline-block">
              <span className="text-[80px] font-light leading-none tracking-tighter text-white/15 md:text-[120px] lg:text-[160px]">
                ₹5,00,000
              </span>
              {/* Gold version over */}
              <span
                className="absolute inset-0 font-display text-[80px] font-light leading-none tracking-tighter md:text-[120px] lg:text-[160px]"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #FFE068 40%, #D4AF37 60%, #A07C1E 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ₹5,00,000
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="font-body mt-6 text-sm tracking-[0.2em] text-white/25">
              Inclusive of bespoke customization · Worldwide delivery · Lifetime warranty
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              {["Limited to 500 units globally", "12-month production queue", "Certificate of authenticity"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-1 w-1 rounded-full bg-[#D4AF37]/40" />
                  <span className="font-body text-xs tracking-[0.15em] text-white/25">{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* ════════════════════════════════════════════════════════════
            CTA SECTION
        ════════════════════════════════════════════════════════════ */}
        <section className="relative py-40 px-8 text-center">
          <div className="gold-line mb-24" />

          {/* Top ambient */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-px w-64 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

          <FadeIn>
            <p className="font-body mb-4 text-xs tracking-[0.5em] text-white/20">ONE SEAT. ONE LEGACY.</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display mx-auto mb-16 max-w-3xl text-5xl font-light leading-tight tracking-tight text-white md:text-7xl">
              Are you ready to<br />
              take your place?
            </h2>
          </FadeIn>

          <FadeIn delay={0.25}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#D4AF37]/30 px-12 py-5"
              style={{
                background: "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0.04) 100%)",
              }}
            >
              {/* Shimmer */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent skew-x-12"
              />

              <span
                className="font-body relative text-sm tracking-[0.35em] transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #FFE068, #D4AF37)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                CLAIM YOUR THRONE
              </span>

              <svg
                className="relative text-[#D4AF37]/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#D4AF37]"
                width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.button>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="font-body mt-8 text-xs tracking-[0.2em] text-white/15">
              By appointment only · Private atelier consultation included
            </p>
          </FadeIn>
        </section>

        {/* ════════════════════════════════════════════════════════════
            FOOTER
        ════════════════════════════════════════════════════════════ */}
        <footer className="border-t border-white/[0.04] py-16 px-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <span className="font-display text-lg tracking-[0.3em] text-white/40">THRONE</span>
            <p className="font-body text-xs tracking-[0.2em] text-white/20">
              © 2025 THRONE ATELIER. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-6 font-body text-xs tracking-[0.2em] text-white/20">
              <span className="cursor-pointer hover:text-white/40 transition-colors">PRIVACY</span>
              <span className="cursor-pointer hover:text-white/40 transition-colors">LEGAL</span>
              <span className="cursor-pointer hover:text-white/40 transition-colors">CONTACT</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}