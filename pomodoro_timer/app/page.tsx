'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#0c0c0f] text-white overflow-x-hidden">

      <section className="relative w-full h-[100vh] flex items-center justify-center">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/karina-timer.mp4" type="video/mp4" />
        </video>

        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-5xl md:text-6xl font-bold tracking-tight"
          >
            Karina Study Timer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="mt-4 text-lg max-w-xl opacity-90"
          >
            Study with Karina from aespa.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            href="/timer"
            className="mt-8 px-8 py-3 bg-white text-black rounded-full font-semibold shadow-lg hover:bg-gray-300 transition"
          >
            Go to Timer
          </motion.a>
        </div>

        <div className="absolute bottom-4 text-xs text-white/70">
          Video from Karina — Weverse
        </div>
      </section>

    </main>
  );
}
