'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Security() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-cred-black to-cred-gray">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="mb-12 flex justify-center">
            <img
              src="https://web-images.credcdn.in/v2/_next/assets/images/landing/datasafe.png"
              alt="Data Safe"
              className="w-24 h-24"
            />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            your data isn't our business.<br />
            keeping it safe is.
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            all your personal data and transactions are encrypted and secured. there's no room 
            for mistakes because we didn't leave any.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
