"use client";

import { motion } from "framer-motion";

const principles = [
  {
    title: "Capital Preservation",
    description: "Our first priority is the protection of principal through exhaustive due diligence and risk assessment."
  },
  {
    title: "Intellectual Rigor",
    description: "We apply first-principles thinking to every investment, challenging consensus and digging deeper than the surface."
  },
  {
    title: "Patient Horizon",
    description: "Markets are volatile in the short term but reflect value in the long term. We are built to wait for the right opportunities."
  },
  {
    title: "Aligned Interests",
    description: "We invest alongside our partners, ensuring our incentives are perfectly aligned with long-term success."
  }
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="section-padding bg-background relative overflow-hidden">
      <div className="section-divider absolute top-0"></div>
      
      <div className="container-max">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24 lg:gap-32">
          <div className="lg:col-span-5">
            <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-10 md:mb-16 font-geist border-l-2 border-foreground/20 pl-6 py-1">Philosophy</h2>
            <h3 className="text-[42px] sm:text-[56px] md:text-[80px] leading-[1.1] md:leading-[1] mb-10 md:mb-16 tracking-tight font-medium">
              A commitment <br />
              to <span className="serif-italic italic text-foreground/30">rigor.</span>
            </h3>
            <p className="text-xl md:text-2xl text-foreground/40 leading-relaxed max-w-md font-light">
              Superior returns are the byproduct of a superior process. 
              Our approach is rooted in deep fundamental analysis.
            </p>
          </div>
          
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 md:gap-12">
              {principles.map((principle, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 items-start p-8 md:p-12 border border-foreground/5 hover:border-foreground/10 hover:bg-foreground/[0.01] transition-all duration-500">
                    <span className="font-geist text-[10px] md:text-[11px] font-bold text-foreground/20 mt-1 md:mt-3 tracking-[0.3em] group-hover:text-foreground/40 transition-colors">0{index + 1}</span>
                    <div>
                      <h4 className="text-2xl md:text-3xl font-medium mb-4 md:mb-6 tracking-tight group-hover:translate-x-1 transition-transform duration-500">{principle.title}</h4>
                      <p className="text-lg md:text-xl text-foreground/40 leading-relaxed max-w-2xl font-light group-hover:text-foreground/60 transition-colors duration-500">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
