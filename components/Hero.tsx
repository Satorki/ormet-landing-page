"use client";

import { motion } from "framer-motion";
import { ArrowRight, CornerRightDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-ormet-blue">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
      >
        <source src="/videos/herovideo.mp4" type="video/mp4" />
      </video>

      <div className="relative z-10 w-full h-full flex items-center">
        {/* Left-aligned semi-transparent rectangle */}
        <div className="w-[80%] bg-[#201E1D]/50 py-20 pl-8 md:pl-16 pr-8 rounded-r-lg">
          <div className="max-w-5xl">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight text-left"
            >
              Zrealizuj swoje pomysły na wyjątkowe prezenty
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl text-left"
            >
              Stwórz z nami personalizowane grawery, które zachwycają – idealne na <span className="text-ormet-gold font-semibold">każdą okazję</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-left"
            >
              <button className="group bg-ormet-gold hover:bg-yellow-500 text-ormet-blue font-bold py-3 px-8 rounded-full inline-flex items-center transition-all duration-300 transform hover:scale-105">
                Sprawdź realizacje
                <CornerRightDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <ArrowRight className="h-8 w-8 text-white rotate-90" />
      </motion.div>
    </section>
  );
}
