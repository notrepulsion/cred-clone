'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Download() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-32 px-6 bg-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto text-center"
      >
        <motion.a
          href="https://app.cred.club/k63y/ciofyb98"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block button-primary text-lg px-20 py-6"
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.98 }}
        >
          DOWNLOAD CRED
        </motion.a>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 text-sm text-gray-500 uppercase tracking-wider"
        >
          Available on iOS and Android
        </motion.p>
      </motion.div>
    </section>
  );
}
