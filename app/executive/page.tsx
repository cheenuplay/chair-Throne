"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ExecutivePage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col">

      {/* NAV */}
      <header className="w-full flex items-center justify-between px-6 md:px-12 py-5 border-b border-white/10">
        <Link href="/" className="text-sm tracking-[0.3em] font-light">
          THRONE
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <Link href="/">Home</Link>
          <Link href="/essential">Essential</Link>
          <Link href="/executive" className="text-white">Executive</Link>
          <Link href="/signature">Signature</Link>
        </nav>
      </header>

      {/* CONTENT */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col items-center max-w-xl"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="drop-shadow-[0_0_40px_rgba(255,255,255,0.08)]"
          >
            <Image
              src="/executive.png"
              alt="Executive Chair"
              width={320}
              height={400}
              priority
            />
          </motion.div>

          <h1 className="mt-12 text-4xl md:text-6xl font-light tracking-tight">
            Executive
          </h1>

          <p className="mt-4 text-sm md:text-base text-white/50">
            Designed for control.
          </p>

          <div className="mt-10 text-4xl font-light text-[#D4AF37]">
            ₹50,000
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="mt-10 px-8 py-3 border border-white text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-300"
          >
            Buy Now
          </motion.button>
        </motion.div>

      </section>

    </main>
  );
}