"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 top-0 bottom-0 anthropic-line opacity-[0.15] hidden md:block"></div>
        <div className="absolute left-0 right-0 top-1/2 h-px bg-foreground/[0.03] -translate-y-1/2"></div>
        
        {/* Animated circles */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.03, 0.05, 0.03],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] rounded-full border border-foreground/[0.05]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.02, 0.04, 0.02],
            rotate: [0, -60, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-[60vw] h-[60vw] rounded-full border border-foreground/[0.03]"
        />
      </div>
      
      <div className="container-max relative z-10">
        <div className="max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-12 md:mb-20">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="font-geist text-[10px] md:text-[12px] font-bold uppercase tracking-[0.5em] text-foreground/30 border-l-2 border-foreground/20 pl-6 py-1"
              >
                Private Equity & Growth
              </motion.span>
            </div>
            
            <h1 className="text-[56px] sm:text-[80px] md:text-[110px] lg:text-[130px] font-medium leading-[1] md:leading-[0.9] tracking-[-0.05em] text-foreground mb-12 md:mb-20">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 1 }}
                className="block"
              >
                White Caps
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="serif-italic italic text-foreground/30 block"
              >
                Capital
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="block"
              >
                Partners.
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-xl md:text-2xl lg:text-3xl text-foreground/40 mb-16 md:mb-24 max-w-2xl leading-relaxed font-light"
            >
              Based in Chicago, we provide strategic capital and deep operational expertise to the next generation of industry leaders with a permanent, long-term horizon.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-8 md:gap-16 items-start"
            >
              <Link 
                href="/investments" 
                className="group relative font-geist inline-flex items-center justify-center bg-foreground text-background px-12 md:px-16 py-5 md:py-7 text-[13px] md:text-[14px] font-bold uppercase tracking-[0.25em] transition-all overflow-hidden w-full sm:w-auto text-center"
              >
                <span className="relative z-10">Our Strategy</span>
                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
              </Link>
              <Link 
                href="/contact" 
                className="group font-geist inline-flex items-center justify-center border-b-2 border-foreground/10 py-5 md:py-7 text-[13px] md:text-[14px] font-bold uppercase tracking-[0.25em] hover:border-foreground transition-all w-full sm:w-auto"
              >
                Get in touch
                <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
