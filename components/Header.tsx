'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="/"
          className="text-2xl font-bold tracking-tight"
          whileHover={{ scale: 1.05 }}
        >
          CRED
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
            credit card bill payment
          </a>
          <a href="/card" className="text-sm text-gray-400 hover:text-white transition-colors">
            CRED pay
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
            CRED mint
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
            CRED garage
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
            CRED escapes
          </a>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-gray-200 transition-colors"
        >
          download CRED
        </motion.button>
      </nav>
    </motion.header>
  );
}
