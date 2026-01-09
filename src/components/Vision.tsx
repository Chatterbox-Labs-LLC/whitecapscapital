"use client";

import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container-max relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-[42px] sm:text-[64px] md:text-[96px] leading-[1.1] md:leading-[1.05] font-medium tracking-tight mb-12 md:mb-16"
          >
            Investing in the <br />
            <span className="serif-italic italic text-foreground/30">architects of the future.</span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="w-16 md:w-24 h-px bg-foreground/10"></div>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            viewport={{ once: true }}
            className="mt-12 md:mt-16 text-xl md:text-2xl text-foreground/40 max-w-2xl mx-auto leading-relaxed font-light"
          >
            We back founders building enduring companies at the intersection of technological breakthrough and consumer resonance.
          </motion.p>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
          maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
        }}></div>
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <svg viewBox="0 0 1400 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-[0.03]">
          <path d="M0 400C200 350 400 450 600 400C800 350 1000 450 1200 400C1400 350 1600 450 1800 400" stroke="currentColor" strokeWidth="0.5" />
          <path d="M0 450C200 400 400 500 600 450C800 400 1000 500 1200 450C1400 400 1600 500 1800 450" stroke="currentColor" strokeWidth="0.5" />
          <path d="M0 500C200 450 400 550 600 500C800 450 1000 550 1200 500C1400 450 1600 550 1800 500" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </section>
  );
}
