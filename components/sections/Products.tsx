'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const products = [
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/snp-logo-final.png",
    title: "scan & pay",
    subtitle: "any UPI QR",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/rupay-logo-final.png",
    title: "UPI payments.",
    subtitle: "on credit.",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/tnp-logo-final.png",
    title: "tap your phone.",
    subtitle: "pay on credit.",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/p2p-logo-final.png",
    title: "send money to",
    subtitle: "any UPI app",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/garage-logo-final.png",
    title: "manage your",
    subtitle: "cars' vitals",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/escapes-logo-final.png",
    title: "travel, curated",
    subtitle: "for members",
  },
];

export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-6 bg-cred-gray">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            upgrade your life.<br />
            bit by bit.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-effect p-8 rounded-3xl hover:bg-white/10 transition-all duration-300 cursor-pointer group"
            >
              <div className="mb-6">
                <img
                  src={product.logo}
                  alt={product.title}
                  className="h-16 object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
              <p className="text-xl text-gray-400">{product.subtitle}</p>
              <button className="mt-6 text-sm text-purple-400 hover:text-purple-300 transition-colors">
                Know more →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
