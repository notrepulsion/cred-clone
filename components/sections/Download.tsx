'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Download() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <a
          href="https://app.cred.club/k63y/ciofyb98"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-16 py-6 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-bold text-xl rounded-full hover:scale-105 transition-transform duration-300 shadow-2xl shadow-purple-500/50"
        >
          DOWNLOAD CRED
        </a>
      </motion.div>
    </section>
  );
}
