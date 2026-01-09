"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Company", href: "/company" },
    { name: "Investments", href: "/investments" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-700 ${
        scrolled ? "bg-background/80 backdrop-blur-2xl border-b border-foreground/5 py-5" : "bg-transparent py-10"
      }`}>
        {/* Progress Bar */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-[2px] bg-foreground/10 origin-left"
          style={{ scaleX: 0 }} // This would normally use useScroll, but keeping it simple for now
        />

        <div className="container-max">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-5 group">
                <Logo className="w-8 h-8 text-foreground transition-all duration-700 group-hover:scale-110" />
                <div className="flex flex-col">
                  <span className="text-[18px] font-medium tracking-[0.2em] uppercase font-geist leading-none">White Caps</span>
                  <span className="text-[10px] font-bold tracking-[0.4em] uppercase font-geist text-foreground/30 leading-none mt-1">Capital Partners</span>
                </div>
              </Link>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-14">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] font-bold uppercase tracking-[0.4em] transition-all hover:text-foreground font-geist relative group ${
                    pathname === link.href ? "text-foreground" : "text-foreground/40"
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-2 left-0 w-0 h-px bg-foreground transition-all duration-500 group-hover:w-full ${
                    pathname === link.href ? "w-full" : ""
                  }`}></span>
                </Link>
              ))}
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground hover:opacity-70 focus:outline-none relative z-50"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
                      <X size={28} strokeWidth={1.5} />
                    </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }}>
                      <Menu size={28} strokeWidth={1.5} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100vh" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden bg-background absolute w-full left-0 top-0 z-40 overflow-hidden"
            >
              <div className="px-6 pt-40 pb-20 flex flex-col h-full">
                <div className="space-y-10">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                    >
                      <Link 
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="block text-5xl font-medium text-foreground tracking-tight"
                      >
                        {link.name}
                        {pathname === link.href && <span className="inline-block ml-4 w-3 h-3 rounded-full bg-foreground" />}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-auto pt-20 border-t border-foreground/5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-8 font-geist">Connect</p>
                  <a href="mailto:inquiries@whitecapscapital.com" className="text-xl font-medium text-foreground">inquiries@whitecapscapital.com</a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
