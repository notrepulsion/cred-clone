'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-6 bg-cred-gray">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
            not everyone<br />
            gets it
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto mb-16">
            like all good things in life, earning a CRED membership is not easy; but the possibility 
            of unlocking a greater future makes the effort worthwhile.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <div className="glass-effect p-8 rounded-3xl">
              <img
                src="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/qr-final.png"
                alt="QR Code"
                className="w-40 h-40 mb-4"
              />
              <p className="text-sm font-semibold">download</p>
              <p className="text-2xl font-bold">CRED</p>
            </div>

            <a
              href="https://app.cred.club/k63y/ciofyb98"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 bg-white text-black font-bold text-lg rounded-full hover:scale-105 transition-transform duration-300"
            >
              DOWNLOAD CRED
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
