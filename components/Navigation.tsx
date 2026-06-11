"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#conditions", label: "Conditions" },
  { href: "#journey", label: "Process" },
  { href: "#stories", label: "Stories" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -70 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#F5F0E8]/95 backdrop-blur-md shadow-sm border-b border-[#D4C5A9]/40"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-[#1C3A2E] flex items-center justify-center">
              <span className="text-[#F5F0E8] font-serif font-bold text-sm">M.O</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-serif font-bold text-[#1C3A2E] text-sm leading-none tracking-wide">Mahlon Obama</div>
              <div className="text-[#C4622D] font-sans text-xs tracking-widest uppercase mt-0.5">Physiotherapist</div>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map(link => (
              <a key={link.href} href={link.href}
                className="font-sans text-sm text-[#6B6560] hover:text-[#1C3A2E] transition-colors tracking-wide">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+254729761362"
              className="flex items-center gap-2 bg-[#1C3A2E] text-[#F5F0E8] font-sans text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#2D5A44] transition-colors">
              <Phone size={13} />
              Book Now
            </a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-[#1C3A2E] p-1">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-4 right-4 z-50 bg-[#F5F0E8] border border-[#D4C5A9] rounded-2xl shadow-xl p-6"
          >
            {links.map((link, i) => (
              <motion.a key={link.href} href={link.href}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setMenuOpen(false)}
                className="block py-3 border-b border-[#D4C5A9]/50 font-sans text-[#1C3A2E] font-medium last:border-0">
                {link.label}
              </motion.a>
            ))}
            <a href="tel:+254729761362"
              className="mt-4 flex items-center justify-center gap-2 bg-[#1C3A2E] text-[#F5F0E8] py-3 rounded-xl font-sans font-semibold text-sm">
              <Phone size={14} /> Call +254 729 761 362
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
