"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Brain, HeartPulse, Stethoscope, Clock, Users } from "lucide-react";
import Image from "next/image";

const pillars = [
  { icon: ShieldCheck, label: "Ground experience", desc: "Fully trained under clinics verified by the Kenya Physiotherapists & Occupational Therapists Association." },
  { icon: Brain, label: "Evidence-based", desc: "Every treatment is grounded in current clinical research and best practice guidelines." },
  { icon: HeartPulse, label: "Personalised plans", desc: "No two bodies are alike. Your recovery plan is built around you — not a template." },
  { icon: Stethoscope, label: "Modern techniques", desc: "Manual therapy, dry needling, electrotherapy, and exercise rehabilitation." },
  { icon: Clock, label: "Flexible hours", desc: "Clinic and home-visit options including evenings and weekends." },
  { icon: Users, label: "Patient first", desc: "You are heard, not hurried. Transparent, honest guidance at every step." },
];

export default function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 bg-[#1C3A2E] overflow-hidden relative">
      {/* Decorative circle */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-[#3D7A5C]/20" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full border border-[#3D7A5C]/20" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-[#C4622D]/20 border border-[#C4622D]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[#C4622D] font-sans text-xs tracking-widest uppercase font-semibold">About Mahlon</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-[#F5F0E8] leading-[1.1]">
              Move Better,<br />
              <span className="italic text-[#C4622D]">Live better</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[#D4C5A9] font-sans text-lg leading-relaxed mb-6">
              Mahlon Obama is a passionate licensed physiotherapist based in Karen, Nairobi bringing evidence-based rehabilitation to clients across the city. With hands-on clinical experience and a genuine care for every patient's outcome, who has built a reputation for results that speak for themselves.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#3D7A5C]">
                <Image src="/mahlon-portrait.png" alt="Mahlon" width={64} height={64} className="object-cover object-top w-full h-full" />
              </div>
              <div>
                <div className="font-serif font-bold text-[#F5F0E8] text-lg">Mahlon Obama</div>
                <div className="text-[#C4622D] font-sans text-sm tracking-wide">Physiotherapist · Karen, Nairobi</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Why Choose cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                className="group p-7 rounded-2xl border border-[#3D7A5C]/40 hover:border-[#C4622D]/50 hover:bg-[#2D5A44]/40 transition-all duration-400 cursor-default"
              >
                <div className="w-11 h-11 rounded-xl bg-[#C4622D]/15 flex items-center justify-center mb-5 group-hover:bg-[#C4622D]/25 transition-colors">
                  <Icon size={20} className="text-[#C4622D]" />
                </div>
                <h3 className="font-sans font-semibold text-[#F5F0E8] text-base mb-2">{p.label}</h3>
                <p className="text-[#D4C5A9]/70 text-sm leading-relaxed font-sans">{p.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Treatment photo strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 rounded-3xl overflow-hidden h-64 md:h-80 relative"
        >
          <Image src="/mahlon-treatment.jpg" alt="Mahlon treating a patient" fill className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C3A2E]/70 via-transparent to-transparent" />
          <div className="absolute left-10 bottom-10">
            <p className="font-serif italic text-[#F5F0E8] text-2xl md:text-3xl max-w-sm leading-snug">
              "Every step forward is progress worth celebrating"
            </p>
            <div className="text-[#C4622D] font-sans text-sm mt-2 tracking-wide">— Mahlon Obama</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
