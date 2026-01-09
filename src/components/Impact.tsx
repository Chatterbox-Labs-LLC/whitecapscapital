"use client";

import { motion } from "framer-motion";
import { Heart, GraduationCap, Building2 } from "lucide-react";

const charities = [
  {
    name: "Lurie Children's Hospital",
    description: "Supporting world-class pediatric care and medical research to improve the lives of children and their families.",
    icon: Heart,
    category: "Healthcare"
  },
  {
    name: "Boys & Girls Clubs",
    description: "Investing in the next generation by providing safe spaces, mentorship, and educational opportunities for youth.",
    icon: Building2,
    category: "Community"
  },
  {
    name: "Erikson Institute",
    description: "Advancing the field of early childhood development through research, education, and clinical services.",
    icon: GraduationCap,
    category: "Education"
  }
];

export default function Impact() {
  return (
    <section id="impact" className="section-padding bg-background relative overflow-hidden">
      <div className="section-divider absolute top-0"></div>
      
      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24 lg:gap-32 mb-16 md:mb-32">
          <div className="lg:col-span-6">
            <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-10 md:mb-16 font-geist border-l-2 border-foreground/20 pl-6 py-1">Philanthropy</h2>
            <h3 className="text-[42px] sm:text-[52px] md:text-[80px] leading-[1.1] md:leading-[1] font-medium tracking-tight mb-10 md:mb-16">
              Commitment to <br />
              <span className="serif-italic italic text-foreground/30">social impact.</span>
            </h3>
          </div>
          <div className="lg:col-span-6 lg:pt-24">
            <p className="text-xl md:text-2xl text-foreground/40 leading-relaxed font-light max-w-xl">
              At White Caps Capital, we believe that our success should contribute to the flourishing of our communities. We are proud to support leading institutions in healthcare, education, and youth development.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {charities.map((charity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 md:p-12 border border-foreground/5 hover:border-foreground/10 hover:bg-foreground/[0.01] transition-all duration-500"
            >
              <div className="mb-8 md:mb-12">
                <charity.icon className="w-6 h-6 md:w-8 md:h-8 text-foreground/20 group-hover:text-foreground/40 transition-colors duration-500" />
              </div>
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-foreground/20 mb-4 md:mb-6 font-geist">{charity.category}</p>
              <h4 className="text-2xl md:text-3xl font-medium mb-6 md:mb-8 tracking-tight group-hover:translate-x-1 transition-transform duration-500">{charity.name}</h4>
              <p className="text-lg md:text-xl text-foreground/40 leading-relaxed font-light group-hover:text-foreground/60 transition-colors duration-500">
                {charity.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 md:mt-32 pt-10 md:pt-16 border-t border-foreground/5">
          <p className="text-[12px] md:text-[13px] text-foreground/30 font-light max-w-2xl leading-relaxed italic">
            Beyond these primary partnerships, we actively support various local schools, hospitals, and community initiatives that align with our values of excellence and opportunity.
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute right-0 bottom-0 w-1/3 h-1/2 pointer-events-none opacity-[0.02]">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="400" cy="400" r="300" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="400" cy="400" r="200" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="400" cy="400" r="100" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </section>
  );
}
