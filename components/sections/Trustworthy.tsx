'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Trustworthy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-gray-400 mb-4">
              crafted for the
            </h2>
            <h3 className="text-6xl md:text-7xl font-bold mb-8">
              creditworthy
            </h3>
            <p className="text-xl text-gray-300 leading-relaxed">
              CRED is a members-only club that enables the trustworthy to make financial progress
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="text-center">
              <div className="glass-effect p-8 rounded-3xl inline-block">
                <img
                  src="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/qr-final.png"
                  alt="QR Code"
                  className="w-48 h-48 mb-4"
                />
                <p className="text-sm font-semibold">download</p>
                <p className="text-2xl font-bold">CRED</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
