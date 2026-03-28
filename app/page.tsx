"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";


/* ───────── CURSOR GLOW ───────── */
function CursorGlow() {
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const sx = useSpring(x, { stiffness: 55, damping: 16 });
  const sy = useSpring(y, { stiffness: 55, damping: 16 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <motion.div style={{ left: sx, top: sy }} className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-1/2">
      <div className="h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.055)_0%,transparent_68%)] blur-3xl" />
    </motion.div>
  );
}

/* ───────── ROTATING TAGLINE ───────── */
const LINES = ["Not just a chair.", "A statement.", "A presence.", "A throne."];

function RotatingTagline() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((p) => (p + 1) % LINES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 mt-6">
      <div className="relative w-full flex items-center justify-center min-h-[100px] md:min-h-[140px]">
        <AnimatePresence mode="wait">
          <motion.h1
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center font-display font-light text-white text-center px-6 max-w-[90%]"   
            style={{
  fontSize: "clamp(32px, 5.2vw, 64px)",
  lineHeight: 1.1,
  wordBreak: "keep-all",
}}
          >
            {LINES[idx]}
          </motion.h1>
        </AnimatePresence>
      </div>

      <div className="flex gap-2 mt-4">
        {LINES.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              width: i === idx ? 24 : 6,
              backgroundColor: i === idx ? "#D4AF37" : "rgba(255,255,255,0.2)",
            }}
            className="h-[3px] rounded-full"
          />
        ))}
      </div>
    </div>
  );
}

/* ───────── REVEAL ───────── */
function Reveal({ children, delay = 0, direction = "up" }: any) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const initial =
    direction === "left"
      ? { opacity: 0, x: -40 }
      : direction === "right"
      ? { opacity: 0, x: 40 }
      : { opacity: 0, y: 30 };

  return (
    <motion.div ref={ref} initial={initial} animate={inView ? { opacity: 1, x: 0, y: 0 } : {}} transition={{ duration: 1, delay }}>
      {children}
    </motion.div>
  );
}

/* ───────── PILLAR CARD ───────── */
function PillarCard({ num, title, body }: any) {
  return (
    <motion.div whileHover={{ y: -4 }} className="space-y-6 border-t border-white/[0.08] pt-8">
      <p className="text-xs tracking-[0.4em] text-[#D4AF37]/50">{num}</p>
      <h3 className="font-display text-2xl md:text-3xl text-white/90">{title}</h3>
      <p className="text-sm leading-7 text-white/35">{body}</p>
    </motion.div>
  );
}

/* ───────── STAT ───────── */
function Stat({ number, label }: any) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-5xl font-light text-[#D4AF37]">{number}</span>
      <span className="text-xs tracking-[0.3em] text-white/30">{label}</span>
    </div>
  );
}

/* ───────── MAIN ───────── */
export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="bg-[#060606] text-white min-h-screen">
      <CursorGlow />

<header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-4">

  {/* LOGO */}
  <div className="text-white font-light tracking-widest text-sm">
    THRONE
  </div>

  {/* NAV */}
  <nav className="hidden md:flex items-center gap-8 text-sm text-white/60">
    <a href="#" className="hover:text-white transition">Home</a>
    <a href="/signature" className="hover:text-white transition">Signature</a>
    <a href="#" className="hover:text-white transition">About</a>
  </nav>

</header>

      {/* HERO */}
      <section ref={heroRef} className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.div style={{ opacity }}>
          <RotatingTagline />
          <p className="mt-12 max-w-xl text-sm text-white/30 leading-7">
            We don't make furniture. We craft authority.
          </p>
        </motion.div>
      </section>

      {/* BRAND STORY */}
      <section className="py-40 px-8 md:px-16 lg:px-28">
        <div className="grid max-w-7xl mx-auto gap-24 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="space-y-10">
              <p className="text-xs tracking-[0.4em] text-[#D4AF37]/50">WHO WE ARE</p>
              <h2 className="text-5xl md:text-6xl font-light leading-tight">
                Born in Milan.
                <br />
                <span className="text-white/40">Worn by the world.</span>
              </h2>
              <div className="h-px w-12 bg-[#D4AF37]/40" />
              <div className="space-y-6 text-sm text-white/30 leading-7">
                <p>THRONE was founded in 2019...</p>
                <p>We do not mass-produce...</p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="space-y-20">
              <div className="border-l pl-8 space-y-6">
                <p className="italic text-2xl text-white/60">"Power is not declared. It is seated."</p>
                <p className="text-xs text-white/30">— LUCA FERRETTI</p>
              </div>

              <div className="grid grid-cols-3 gap-10 border-t pt-12">
                <Stat number="500" label="ANNUAL UNITS" />
                <Stat number="200+" label="CRAFT HOURS" />
                <Stat number="47" label="COUNTRIES" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

<section className="py-32 px-6 md:px-16 lg:px-28">
  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

    {/* ESSENTIAL */}
    <Link href="/essential">
      <div className="group cursor-pointer border border-white/10 p-8 text-center hover:bg-white hover:text-black transition">
        <h3 className="text-2xl font-light">Essential</h3>
        <p className="text-sm mt-2 opacity-60">₹5,000</p>
      </div>
    </Link>

    {/* EXECUTIVE */}
    <Link href="/executive">
      <div className="group cursor-pointer border border-white/10 p-8 text-center hover:bg-white hover:text-black transition">
        <h3 className="text-2xl font-light">Executive</h3>
        <p className="text-sm mt-2 opacity-60">₹50,000</p>
      </div>
    </Link>

    {/* SIGNATURE */}
    <Link href="/signature">
      <div className="group cursor-pointer border border-[#D4AF37]/30 p-8 text-center hover:bg-[#D4AF37] hover:text-black transition">
        <h3 className="text-2xl font-light">Signature</h3>
        <p className="text-sm mt-2 opacity-60">₹5,00,000</p>
      </div>
    </Link>

  </div>
</section>

      {/* PRINCIPLES */}
      <section className="py-32 px-8 md:px-16 lg:px-28">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="space-y-6 mb-20">
              <p className="text-xs tracking-[0.4em] text-[#D4AF37]/50">OUR PRINCIPLES</p>
              <h2 className="text-5xl md:text-6xl font-light">
                Three pillars.
                <br />
                No exceptions.
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-14">
            <PillarCard num="01" title="Uncompromising Craft" body="Every joint..." />
            <PillarCard num="02" title="Living Materials" body="We source..." />
            <PillarCard num="03" title="Intentional Rarity" body="500 pieces..." />
          </div>
        </div>
      </section>
    </div>
  );
}