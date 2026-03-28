"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function EssentialPage() {
  return (
    <main className="min-h-screen bg-white text-black flex flex-col">

      {/* NAV */}
      <header className="w-full flex items-center justify-between px-6 md:px-12 py-5 border-b border-black/10">
        <Link href="/" className="text-sm tracking-[0.3em] font-medium">
          THRONE
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-black/60">
          <Link href="/">Home</Link>
          <Link href="/essential" className="text-black">Essential</Link>
          <Link href="/executive">Executive</Link>
          <Link href="/signature">Signature</Link>
        </nav>
      </header>

      {/* CONTENT */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center max-w-xl"
        >
          <Image
            src="/essential.png"
            alt="Essential Chair"
            width={280}
            height={360}
            priority
          />

          <h1 className="mt-12 text-4xl md:text-6xl font-light tracking-tight">
            Essential
          </h1>

          <p className="mt-4 text-sm md:text-base text-black/50">
            Simplicity. Done right.
          </p>

          <div className="mt-10 text-3xl font-medium">
            ₹5,000
          </div>

          <button className="mt-10 px-8 py-3 border border-black text-sm tracking-wide hover:bg-black hover:text-white transition-all duration-300">
            Buy Now
          </button>
        </motion.div>

      </section>

    </main>
  );
}