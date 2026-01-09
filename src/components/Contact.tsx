"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-background relative overflow-hidden">
      <div className="section-divider absolute top-0"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--foreground) 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 md:gap-24 lg:gap-32">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-10 md:mb-16 font-geist border-l-2 border-foreground/20 pl-6 py-1">Inquiries</h2>
              <h3 className="text-[42px] sm:text-[52px] md:text-[72px] leading-[1.1] md:leading-[1] mb-10 md:mb-16 font-medium tracking-tight">
                Initiate <br />
                <span className="serif-italic italic text-foreground/30">correspondence.</span>
              </h3>
              
              <div className="space-y-12 md:space-y-20 mt-12 md:mt-24">
                <div>
                  <p className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.4em] text-foreground/20 mb-4 md:mb-6 font-geist">Registered Office</p>
                  <p className="text-xl md:text-2xl font-medium text-foreground leading-snug">
                    110 North Wacker Drive <br />
                    Suite 2500 <br />
                    Chicago, IL 60606
                  </p>
                </div>
                
                <div>
                  <p className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.4em] text-foreground/20 mb-4 md:mb-6 font-geist">Direct Communication</p>
                  <p className="text-xl md:text-2xl font-medium text-foreground hover:text-foreground/60 transition-colors">
                    <a href="mailto:inquiries@whitecapscapital.com">inquiries@whitecapscapital.com</a>
                  </p>
                </div>

                <div className="pt-8 border-t border-foreground/5">
                  <p className="text-sm text-foreground/40 font-light leading-relaxed">
                    Our team typically responds to institutional inquiries within <br className="hidden md:block" />
                    two business days.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-foreground/[0.01] border border-foreground/5 p-8 md:p-16 lg:p-20 relative overflow-hidden group"
            >
              {/* Subtle accent corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-foreground/[0.02] -rotate-45 translate-x-12 -translate-y-12 transition-transform group-hover:translate-x-10 group-hover:-translate-y-10"></div>
              
              <form className="space-y-8 md:space-y-12 relative z-10">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                  <div className="space-y-4">
                    <label className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/30 font-geist">Full Name</label>
                    <input type="text" className="w-full bg-transparent border-b border-foreground/10 py-4 focus:outline-none focus:border-foreground transition-all duration-300 text-xl font-light placeholder:text-foreground/10" placeholder="John Doe" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/30 font-geist">Email Address</label>
                    <input type="email" className="w-full bg-transparent border-b border-foreground/10 py-4 focus:outline-none focus:border-foreground transition-all duration-300 text-xl font-light placeholder:text-foreground/10" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <label className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/30 font-geist">Inquiry Type</label>
                  <div className="relative">
                    <select className="w-full bg-transparent border-b border-foreground/10 py-4 focus:outline-none focus:border-foreground transition-all duration-300 text-xl font-light appearance-none">
                      <option className="bg-background">Investment Proposal</option>
                      <option className="bg-background">Strategic Partnership</option>
                      <option className="bg-background">Media Inquiry</option>
                      <option className="bg-background">Other</option>
                    </select>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-20">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 4L6 9L11 4" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/30 font-geist">Message</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-foreground/10 py-4 focus:outline-none focus:border-foreground transition-all duration-300 text-xl font-light resize-none placeholder:text-foreground/10" placeholder="Your message here..."></textarea>
                </div>

                <button className="group relative w-full bg-foreground text-background py-6 md:py-8 font-geist text-[12px] md:text-[13px] font-bold uppercase tracking-[0.4em] overflow-hidden transition-transform active:scale-[0.98]">
                  <span className="relative z-10 transition-colors group-hover:text-white">Send Message</span>
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                </button>

                <p className="text-[10px] md:text-[11px] text-foreground/20 font-light leading-relaxed font-geist text-center italic">
                  By submitting this form, you acknowledge that communication does not constitute <br className="hidden md:block" />
                  an investment agreement or binding financial commitment.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
