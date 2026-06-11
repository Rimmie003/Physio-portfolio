"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Dumbbell, Scissors, Zap, Brain, Move, Home, Plus, Minus } from "lucide-react";

const services = [
  { icon: Dumbbell, num: "01", title: "Sports Injury Rehabilitation", short: "From injury to peak performance.",
    desc: "Targeted programs for acute and chronic sports injuries — ACL rehab, muscle tears, tendinopathies, and return-to-sport protocols. Built for athletes of every level.", tag: "Sports" },
  { icon: Scissors, num: "02", title: "Post-Surgical Recovery", short: "Phased rehab after your operation.",
    desc: "Structured recovery following joint replacements, spinal surgery, rotator cuff repair, and more — aligned with your surgical team from prehab through full restoration.", tag: "Surgery" },
  { icon: Zap, num: "03", title: "Pain Management", short: "Evidence-based relief, not just masking.",
    desc: "Chronic and acute pain assessed holistically — back pain, headaches, nerve pain, fibromyalgia — treated with manual therapy, education, and progressive exercise.", tag: "Pain" },
  { icon: Brain, num: "04", title: "Stroke Rehabilitation", short: "Neurological recovery with compassion.",
    desc: "Motor relearning, balance training, gait rehabilitation, and spasticity management for stroke survivors — patient, expert, and results-driven.", tag: "Neuro" },
  { icon: Move, num: "05", title: "Mobility Training", short: "Move better. Feel better. Age better.",
    desc: "Targeted flexibility and mobility programs for stiff joints, poor posture, and restricted movement — for everyone from desk workers to older adults.", tag: "Mobility" },
  { icon: Home, num: "06", title: "Home-Based Therapy", short: "Clinic-quality care at your door.",
    desc: "Professional home visits across Nairobi — ideal for post-op patients, the elderly, or anyone who prefers the comfort and privacy of home treatment.", tag: "Home" },
];

export default function ServicesSection() {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="services" className="py-28 bg-[#F5F0E8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              className="inline-block bg-[#1C3A2E]/10 rounded-full px-4 py-1.5 mb-5">
              <span className="text-[#1C3A2E] font-sans text-xs tracking-widest uppercase font-semibold">Specialisations</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl font-bold text-[#1C3A2E] leading-[1.1]">
              Services<br /><span className="italic text-[#C4622D]">Offered</span>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
            className="text-[#6B6560] font-sans max-w-sm leading-relaxed">
            A comprehensive range of physiotherapy services, each tailored to your body, your goals, and your timeline.
          </motion.p>
        </div>

        <div className="divide-y divide-[#D4C5A9]">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isOpen = open === svc.num;
            return (
              <motion.div key={svc.num}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.05 * i }}
                className={`group transition-colors duration-300 ${isOpen ? "bg-[#1C3A2E] -mx-6 px-6 rounded-2xl" : "hover:bg-[#EDE8DB]"}`}
              >
                <button onClick={() => setOpen(isOpen ? null : svc.num)}
                  className="w-full flex items-center gap-6 py-7 text-left">
                  <span className={`font-serif text-sm font-bold transition-colors ${isOpen ? "text-[#C4622D]" : "text-[#C4622D]/40"}`}>{svc.num}</span>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-[#C4622D]/20" : "bg-[#1C3A2E]/8 group-hover:bg-[#1C3A2E]/12"}`}>
                    <Icon size={18} className={isOpen ? "text-[#C4622D]" : "text-[#1C3A2E]"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`font-sans font-semibold text-lg transition-colors ${isOpen ? "text-[#F5F0E8]" : "text-[#1C3A2E]"}`}>{svc.title}</div>
                    <div className={`font-sans text-sm transition-colors ${isOpen ? "text-[#D4C5A9]/70" : "text-[#6B6560]"}`}>{svc.short}</div>
                  </div>
                  <span className={`font-sans text-xs tracking-widest uppercase px-3 py-1 rounded-full border transition-colors shrink-0 hidden md:block ${isOpen ? "border-[#3D7A5C] text-[#D4C5A9]" : "border-[#D4C5A9] text-[#6B6560]"}`}>{svc.tag}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-[#C4622D]" : "bg-[#D4C5A9]"}`}>
                    {isOpen ? <Minus size={14} className="text-white" /> : <Plus size={14} className="text-[#6B6560]" />}
                  </div>
                </button>
                {isOpen && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                    className="pb-7 pl-16">
                    <p className="text-[#D4C5A9] font-sans leading-relaxed max-w-2xl">{svc.desc}</p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
