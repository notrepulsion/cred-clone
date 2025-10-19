'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Rewards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <img
              src="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/rewards-desktop-poster.jpg?tr=q-95"
              alt="CRED Rewards"
              className="w-full rounded-3xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              feel the odds fall<br />
              in your favor
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              unlock cashback, exclusive rewards from select brands, and special access to 
              curated products and experiences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
