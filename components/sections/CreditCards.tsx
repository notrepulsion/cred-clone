'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CreditCards() {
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
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              do more with<br />
              your credit cards
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              manage your credit cards better and improve your credit score: receive payment reminders, 
              uncover hidden fees, get spending insights, and discover ways to maximize card benefits.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/ccbp-fold-poster.jpg?tr=q-95"
              alt="Credit Card Management"
              className="w-full rounded-3xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
