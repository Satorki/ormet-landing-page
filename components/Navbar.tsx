"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "O nas", href: "#about" },
  { name: "Oferta", href: "#offer" },
  { name: "Realizacje", href: "#projects" },
  { name: "Kontakt", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-50 bg-ormet-purple text-white shadow-md"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">


              {/* Logo */}
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="relative w-32 h-10">
                  <Image 
                    src="/images/logo-white.png" 
                    alt="Ormet Logo" 
                    fill
                    className="object-contain object-left"
                    priority
                  />
                </div>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="hover:text-ormet-gold transition-colors duration-300 px-3 py-2 rounded-md text-lg font-medium"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="inline-flex items-center justify-center p-2 rounded-md text-ormet-gold hover:text-white focus:outline-none"
                >
                  {isOpen ? <X className="h-10 w-10" /> : (
                    <div className="flex flex-col gap-1.5 w-8">
                        <span className="block h-0.5 w-full bg-ormet-gold"></span>
                        <span className="block h-0.5 w-full bg-ormet-gold"></span>
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden absolute top-full left-0 w-full bg-ormet-purple border-t border-white/10 overflow-hidden"
              >
                <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-white hover:text-ormet-gold block px-3 py-3 text-lg font-medium border-b border-white/5 last:border-none"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
