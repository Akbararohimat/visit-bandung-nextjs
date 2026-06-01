"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="relative z-10 mt-32 max-w-3xl"
    >
      <p className="mb-4 flex items-center gap-2 text-sm uppercase tracking-[0.4em] text-[#E86A33]">
        <MapPin size={18} />
        West Java, Indonesia
      </p>

      <h2 className="text-7xl font-black leading-none md:text-9xl">
        VISIT <br /> BANDUNG
      </h2>

      <p className="mt-6 max-w-xl text-white/70">
        Explore the cool air, creative streets, mountain views, and hidden gems
        of Bandung city.
      </p>

      <div className="mt-10 flex gap-4">
        <button className="rounded-full bg-[#E86A33] px-7 py-3 font-semibold transition hover:scale-105">
          Explore Now
        </button>

        <button className="rounded-full border border-white/20 px-7 py-3 font-semibold backdrop-blur-md transition hover:bg-white/10">
          Learn More
        </button>
      </div>
    </motion.div>
  );
}