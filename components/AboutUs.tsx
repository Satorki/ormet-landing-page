"use client";

import { motion } from "framer-motion";
import { ArrowRight, CornerRightDown } from "lucide-react";
import Image from "next/image";

export function AboutUs() {
  return (
    <section id="about" className="py-20 bg-[#4D4988] text-white overflow-hidden">
      <div className="mx-auto relative max-w-[1920px]">
        
        {/* Title - Top aligned */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold leading-tight px-4">
            Precyzja i personalizacja na najwyższym poziomie
          </h2>
        </motion.div>

        <div className="relative flex flex-col lg:block min-h-[600px]">
          {/* Image Side - Sticked to left */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] lg:h-[500px] w-full lg:w-[60%] rounded-tr-[3rem] overflow-hidden z-10"
          >
            <Image 
              src="/images/about.jpg" 
              alt="Praca w warsztacie"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Text Side - Overlapping */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:absolute lg:top-[300px] lg:right-0 w-full lg:w-[50%] z-20 mt-[-50px] lg:mt-0"
          >
            <div className="bg-[#3b3768] p-8 lg:p-16 rounded-bl-[3rem] lg:rounded-l-[3rem] shadow-xl">
              <div className="space-y-6 text-gray-200 text-lg">
                <p className="text-xl md:text-2xl font-medium">
                  Nasze grawery to gwarancja trwałości, estetyki i dbałości o każdy detal.
                </p>
                <p>
                  Z nami możesz stworzyć wyjątkowe prezenty, personalizowane tabliczki czy elementy dekoracyjne.
                </p>
              </div>

              <div className="mt-10">
                <button className="group bg-ormet-gold hover:bg-yellow-500 text-ormet-blue font-bold py-3 px-8 rounded-full inline-flex items-center transition-all duration-300 transform hover:scale-105">
                  Poznaj Ofertę
                  <CornerRightDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
