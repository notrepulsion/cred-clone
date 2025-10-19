'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const products = [
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/snp-logo-final.png",
    title: "scan & pay",
    subtitle: "any UPI QR",
    color: "from-purple-600/20 to-pink-600/20",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/rupay-logo-final.png",
    title: "UPI payments.",
    subtitle: "on credit.",
    color: "from-blue-600/20 to-cyan-600/20",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/tnp-logo-final.png",
    title: "tap your phone.",
    subtitle: "pay on credit.",
    color: "from-green-600/20 to-emerald-600/20",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/p2p-logo-final.png",
    title: "send money to",
    subtitle: "any UPI app",
    color: "from-orange-600/20 to-yellow-600/20",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/garage-logo-final.png",
    title: "manage your",
    subtitle: "cars' vitals",
    color: "from-red-600/20 to-pink-600/20",
  },
  {
    logo: "https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/escapes-logo-final.png",
    title: "travel, curated",
    subtitle: "for members",
    color: "from-indigo-600/20 to-purple-600/20",
  },
];

export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            upgrade your life.<br />
            <span className="text-gradient-purple">bit by bit.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.4, 0, 0.2, 1]
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              <motion.div
                className={`relative glass-effect p-10 rounded-3xl cursor-pointer overflow-hidden h-full border border-white/5`}
                whileHover={{ 
                  scale: 1.03,
                  borderColor: 'rgba(255,255,255,0.15)',
                  transition: { duration: 0.3 }
                }}
              >
                {/* Gradient Background on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  style={{ filter: 'blur(20px)' }}
                />

                {/* Content */}
                <div className="relative z-10">
                  <motion.div 
                    className="mb-8"
                    animate={{
                      y: hoveredIndex === index ? -5 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={product.logo}
                      alt={product.title}
                      className="h-20 w-auto object-contain"
                    />
                  </motion.div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
                    {product.title}
                  </h3>
                  <p className="text-xl text-gray-400 mb-6">{product.subtitle}</p>
                  
                  <motion.button
                    className="text-sm font-semibold text-white/70 group-hover:text-white flex items-center gap-2 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    Know more 
                    <motion.span
                      animate={{ x: hoveredIndex === index ? 5 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      →
                    </motion.span>
                  </motion.button>
                </div>

                {/* Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                  initial={{ x: '-100%' }}
                  animate={hoveredIndex === index ? { x: '100%' } : { x: '-100%' }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
