"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      <div className="section-divider absolute top-0"></div>
      
      <div className="container-max">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24 lg:gap-32">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-10 md:mb-16 font-geist border-l-2 border-foreground/20 pl-6 py-1">The Firm</h2>
              <h3 className="text-[42px] sm:text-[52px] md:text-[72px] leading-[1.1] md:leading-[1] mb-10 md:mb-16 font-medium tracking-tight">
                Built on integrity and <br />
                <span className="serif-italic italic text-foreground/30">intellectual rigor.</span>
              </h3>
              
              <div className="space-y-8 md:space-y-12 text-xl md:text-2xl text-foreground/40 leading-relaxed font-light">
                <p>
                  White Caps Capital is an independent, Chicago-based investment firm focused on identifying fundamental value in the global technology and consumer sectors.
                </p>
                <p>
                  We believe that superior returns are the byproduct of a superior process. Our approach is rooted in deep fundamental research, a contrarian mindset, and a permanent capital horizon that allows us to build for the long-term.
                </p>
                
                <div className="pt-10 md:pt-16 border-t border-foreground/5 grid grid-cols-2 gap-8 md:gap-12 font-geist">
                  <div className="group cursor-default">
                    <p className="text-xl md:text-2xl font-medium text-foreground mb-2 md:mb-3 transition-colors group-hover:text-accent">Chicago</p>
                    <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30">Global Headquarters</p>
                  </div>
                  <div className="group cursor-default">
                    <p className="text-xl md:text-2xl font-medium text-foreground mb-2 md:mb-3 transition-colors group-hover:text-accent">London</p>
                    <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30">Strategic Operations</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:col-span-6 lg:pt-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="bg-foreground/[0.02] aspect-square flex items-center justify-center border border-foreground/5 relative overflow-hidden group"
            >
              {/* Animated background lines */}
              <div className="absolute inset-0 opacity-[0.03] transition-opacity group-hover:opacity-[0.05]" style={{ 
                backgroundImage: `linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}></div>
              
              <div className="text-center p-8 md:p-12 relative z-10 transition-transform duration-700 group-hover:scale-110">
                <span className="text-[80px] md:text-[120px] font-medium text-foreground/5 leading-none select-none tracking-tighter">WCC</span>
                <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/20 mt-6 md:mt-8 font-geist">Established MMXXVI</p>
              </div>

              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-foreground/10"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-foreground/10"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-foreground/10"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-foreground/10"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
