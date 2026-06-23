"use client";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, MapPin } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen bg-[#F5F0E8] pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top tag line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 pt-12 mb-8"
        >
          <div className="flex items-center gap-1.5 bg-[#1C3A2E]/10 rounded-full px-4 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4622D] animate-pulse" />
            <span className="font-sans text-xs text-[#1C3A2E] tracking-widest uppercase font-semibold">Available for Consultations</span>
          </div>
          <div className="flex items-center gap-1 text-[#6B6560] text-xs font-sans">
            <MapPin size={11} />
            Karen, Nairobi
          </div>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-end">

          {/* Left — text */}
          <div className="pb-16">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-6xl md:text-7xl xl:text-8xl font-bold text-[#1C3A2E] leading-[1.02] mb-6"
            >
              Expert<br />
              <span className="italic text-[#C4622D]">Care,</span><br />
              Proven recovery.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="font-sans text-[#6B6560] text-lg leading-relaxed mb-10 max-w-md"
            >
            Physiotherapy grounded in evidence and tailored to you.I'm here to help you recover, move freely, and get back to living healthy.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap gap-4 mb-14"
            >
              <a href="#contact"
                className="group flex items-center gap-2 bg-[#1C3A2E] text-[#F5F0E8] font-sans font-semibold px-7 py-4 rounded-full hover:bg-[#2D5A44] transition-all duration-300 hover:gap-3">
                Book a Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="https://wa.me/254729761362?text=Hello%20Mahlon%2C%20I%20would%20like%20to%20book%20a%20consultation"
                target="_blank"
                className="flex items-center gap-2 border-2 border-[#1C3A2E] text-[#1C3A2E] font-sans font-semibold px-7 py-4 rounded-full hover:bg-[#1C3A2E]/5 transition-colors">
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </motion.div>

            {/* Stat strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex gap-10 border-t border-[#D4C5A9] pt-8"
            >
              {[
                { val: "100+", label: "Happy Clients" },
                { val: "2+", label: "Years Practice" },
                { val: "95%", label: "Satisfaction Rate" },
              ].map(({ val, label }) => (
                <div key={label}>
                  <div className="font-serif font-bold text-[#1C3A2E] text-3xl">{val}</div>
                  <div className="text-[#6B6560] text-xs font-sans mt-1 tracking-wide">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — image composition */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:h-[85vh] flex items-end"
          >
            {/* Main portrait */}
            <div className="relative w-full h-[70vh] lg:h-full rounded-3xl overflow-hidden bg-[#D4C5A9]">
              <Image
                src="/mahlon-portrait.png"
                alt="Mahlon Obama, Physiotherapist"
                fill
                className="object-cover object-top"
                priority
                
              />
              {/* Subtle gradient at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1C3A2E]/30 to-transparent" />
            </div>

          

            {/* Name badge */}
            <motion.div
              className="absolute -right-0 top-14 bg-[#F5F0E8] rounded-2xl px-5 py-4 shadow-xl border border-[#D4C5A9]"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
            >
              <div className="font-serif font-bold text-[#1C3A2E] text-base">NEXT STEP PHYSIO</div>
              <div className="text-[#C4622D] font-sans text-xs tracking-widest uppercase mt-0.9">Home-based therapy</div>
              <div className="mt-2 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C4622D] text-xs">★</span>
                ))}
              </div>
            </motion.div>

            {/* Decorative blob */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-full bg-[#C4622D]/10 -z-10" />
            <div className="absolute -top-8 -left-4 w-32 h-32 rounded-full bg-[#1C3A2E]/8 -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Scrolling ticker */}
      <div className="mt-16 py-4 bg-[#1C3A2E] overflow-hidden">
        <div className="flex whitespace-nowrap marquee-inner gap-12">
          {[...Array(2)].map((_, gi) => (
            <div key={gi} className="flex gap-12 items-center">
              {["Sports injury rehab", "Post-Surgical recovery", "Pain management", "Stroke rehabilitation", "Mobility training", "Home-based therapy", "Manual therapy", "Dry needling"].map((item) => (
                <span key={item} className="font-sans text-[#F5F0E8]/70 text-sm tracking-widest uppercase flex items-center gap-6">
                  {item} <span className="text-[#C4622D] text-lg">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
