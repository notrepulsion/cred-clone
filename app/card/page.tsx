'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Header from '@/components/Header';

export default function CardPage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <>
      <Header />
      <main className="bg-black min-h-screen">
        {/* Hero Section */}
        <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <motion.div 
            style={{ opacity, scale }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black z-10" />
            <motion.img
              src="https://web-images.credcdn.in/v2/_next/assets/images/credit-card/desktop/hero/hero-fold-fallback.png?tr=orig"
              alt="CRED Card"
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative z-20 text-center px-6 max-w-7xl mx-auto pt-32"
          >
            <motion.p
              className="text-sm uppercase tracking-widest text-gray-400 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              TURN THE SOUND ON
            </motion.p>

            <motion.h1 
              className="text-5xl md:text-7xl lg:text-[100px] font-black mb-8 tracking-tighter leading-[0.95] uppercase"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <span className="text-gradient inline-block">A REFLECTION</span><br />
              <span className="text-gradient inline-block">OF CLARITY</span>
            </motion.h1>
          </motion.div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </section>

        {/* Intro Section */}
        <section className="py-32 px-6 bg-black">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h2 className="text-6xl md:text-7xl font-black mb-8 leading-tight">
                it pays <br />
                <span className="text-gradient-purple">to be you</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                you don't need a card that promises the good life. you need one that keeps up with yours. 
                this one's designed to reward your life, just as you live it. meet a credit card that's an 
                embodiment of clarity.
              </p>
              <p className="text-lg text-gray-500 mt-8 italic">
                in form and function.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Design Section */}
        <section className="py-32 px-6 bg-gradient-to-b from-black to-[#0a0a0a]">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <h2 className="text-5xl md:text-7xl font-black mb-12">
                designed to <br />
                <span className="text-gradient-purple">outlast time.</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                a design that's timeless, honest, and precise; so that it feels right in your hand today, 
                tomorrow, and for as long as you carry it.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <img
                src="https://web-images.credcdn.in/v2/_next/assets/images/credit-card/desktop/animated-card/cred-card-desktop.png?tr=orig"
                alt="CRED Card Design"
                className="w-full max-w-4xl mx-auto animate-float"
              />
            </motion.div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-32 px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-black text-center mb-20"
            >
              earn with <span className="text-gradient-purple">every spend</span>
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  image: "https://web-images.credcdn.in/v2/_next/assets/images/credit-card/desktop/usecase/fold-1/desktop-fold-01.png?tr=orig",
                  title: "wherever you shop",
                  desc: "get rewarded, whether you're shopping online or at your favorite store."
                },
                {
                  image: "https://web-images.credcdn.in/v2/_next/assets/images/credit-card/desktop/usecase/fold-1/desktop-fold-02.png?tr=orig",
                  title: "whatever you buy",
                  desc: "make every indulgence count. earn reward points on every spend via CRED and outside it."
                },
                {
                  image: "https://web-images.credcdn.in/v2/_next/assets/images/credit-card/desktop/usecase/fold-1/desktop-fold-3.png?tr=orig",
                  title: "wherever you go",
                  desc: "scan & pay any QR code, no matter where you are when the whim strikes."
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className="group"
                >
                  <div className="glass-effect rounded-3xl p-8 card-hover">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover rounded-2xl mb-6"
                    />
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Cashback Section */}
        <section className="py-32 px-6 bg-gradient-to-b from-black to-[#0a0a0a]">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-6xl md:text-7xl font-black mb-12">
                all desires <br />
                <span className="text-gradient-purple">pay back</span>
              </h2>
              
              <div className="glass-effect rounded-3xl p-12 max-w-4xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="text-left">
                    <h3 className="text-3xl font-bold mb-6">5% back<br />on every spend</h3>
                    <p className="text-gray-400 mb-4">all major shopping sites</p>
                    <p className="text-gray-400 mb-4">
                      transactions within CRED (CRED pay, CRED store, CRED travel, and UPI payments on online checkouts)
                    </p>
                    <p className="text-xs text-gray-600 mt-6">*T&C apply</p>
                  </div>
                  <div>
                    <img
                      src="https://web-images.credcdn.in/v2/_next/assets/images/credit-card/desktop/benefits/shopping-cart-fallback.png?tr=orig"
                      alt="Cashback"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 mt-12">
                <span className="text-gray-500 text-sm">powered by</span>
                <img
                  src="https://web-images.credcdn.in/v2/_next/assets/images/credit-card/desktop/usecase/Rupay_icon.png"
                  alt="RuPay"
                  className="h-8"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 bg-black">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              this piece of art<br />
              <span className="text-gradient-purple">belongs in your wallet</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              we'll notify you when you can apply for the card.
            </p>
            <motion.button
              className="button-primary px-16 py-5 text-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              NOTIFY ME
            </motion.button>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-6 text-center text-gray-600 border-t border-gray-900">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs mb-4">© 2024 CRED. This is a high-fidelity replica for demonstration purposes.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
