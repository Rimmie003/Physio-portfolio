"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";

type Region = { id: string; label: string; cx: number; cy: number; r: number; conditions: string[]; symptoms: string[]; treatments: string[]; };

const regions: Region[] = [
  { id: "neck", label: "Neck", cx: 120, cy: 55, r: 13,
    conditions: ["Cervical Disc Herniation", "Whiplash", "Cervicogenic Headache", "Torticollis"],
    symptoms: ["Neck stiffness & limited rotation", "Radiating arm pain", "Headaches at base of skull", "Muscle spasms"],
    treatments: ["Cervical manual therapy", "Neural mobilisation", "Deep neck flexor strengthening", "Posture re-education"] },
  { id: "shoulder", label: "Shoulder", cx: 77, cy: 87, r: 13,
    conditions: ["Rotator Cuff Tear", "Frozen Shoulder", "Shoulder Impingement", "Bursitis"],
    symptoms: ["Difficulty lifting arm overhead", "Night pain", "Clicking sensation", "Shoulder weakness"],
    treatments: ["Rotator cuff strengthening", "Joint mobilisation", "Dry needling", "Scapular stabilisation"] },
  { id: "elbow", label: "Elbow", cx: 63, cy: 115, r: 11,
    conditions: ["Tennis Elbow", "Golfer's Elbow", "Cubital Tunnel Syndrome"],
    symptoms: ["Lateral / medial elbow pain", "Weak grip", "Pain with rotation", "Tingling fingers"],
    treatments: ["Eccentric loading", "Friction massage", "Bracing & taping", "Neural mobilisation"] },
  { id: "lower-back", label: "Lower Back", cx: 120, cy: 128, r: 15,
    conditions: ["Disc Bulge / Herniation", "Lumbar Spondylosis", "Facet Joint Syndrome", "Sacroiliac Dysfunction"],
    symptoms: ["Persistent lower back ache", "Radiating leg pain", "Stiffness after rest", "Difficulty bending"],
    treatments: ["Core stabilisation", "McKenzie Method", "Manual therapy", "Dry needling"] },
  { id: "hip", label: "Hip", cx: 105, cy: 148, r: 12,
    conditions: ["Hip Impingement (FAI)", "Gluteal Tendinopathy", "Osteoarthritis", "Groin Strain"],
    symptoms: ["Groin / buttock pain", "Pain with prolonged sitting", "Hip clicking", "Reduced range of motion"],
    treatments: ["Hip strengthening", "Load management", "Manual therapy", "Gait retraining"] },
  { id: "knee", label: "Knee", cx: 110, cy: 183, r: 12,
    conditions: ["ACL / Meniscus Injury", "Patellofemoral Syndrome", "IT Band Syndrome", "Knee Osteoarthritis"],
    symptoms: ["Pain around kneecap", "Swelling after activity", "Instability", "Pain on stairs"],
    treatments: ["Quad & glute rehab", "Biomechanical correction", "Bracing", "Return-to-sport program"] },
  { id: "ankle", label: "Ankle", cx: 113, cy: 220, r: 11,
    conditions: ["Ankle Sprain", "Achilles Tendinopathy", "Plantar Fasciitis", "Peroneal Injury"],
    symptoms: ["Lateral ankle pain", "Morning heel pain", "Difficulty on uneven ground", "Recurrent sprains"],
    treatments: ["Proprioception training", "Eccentric calf loading", "Orthotics guidance", "Gradual return to activity"] },
];

export default function ConditionsSection() {
  const [active, setActive] = useState<Region>(regions[3]);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="conditions" className="py-28 bg-[#EDE8DB] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              className="inline-block bg-[#1C3A2E]/10 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[#1C3A2E] font-sans text-xs tracking-widest uppercase font-semibold">Interactive Body Map</span>
            </motion.div>

            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl font-bold text-[#1C3A2E] leading-[1.1] mb-4">
              Where does<br /><span className="italic text-[#C4622D]">it hurt?</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
              className="text-[#6B6560] font-sans text-base leading-relaxed mb-10">
              Tap a body region to explore conditions Mahlon treats, common symptoms, and his treatment approach.
            </motion.p>

            {/* Body SVG */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}
              className="flex justify-center lg:justify-start">
              <svg viewBox="0 0 240 270" className="w-56 md:w-64">
                {/* Silhouette */}
                <g fill="#1C3A2E" opacity="0.12">
                  <circle cx="120" cy="26" r="20" />
                  <rect x="114" y="45" width="12" height="14" rx="3" />
                  <path d="M78 62 Q120 57 162 62 L165 135 Q120 143 75 135 Z" />
                  <path d="M78 65 L55 78 L44 122 L60 125 L68 82 L82 70 Z" />
                  <path d="M162 65 L185 78 L196 122 L180 125 L172 82 L158 70 Z" />
                  <path d="M44 122 L38 158 L54 159 L60 125 Z" />
                  <path d="M196 122 L202 158 L186 159 L180 125 Z" />
                  <path d="M84 133 Q120 140 156 133 L153 162 Q120 168 87 162 Z" />
                  <path d="M87 160 L83 198 L103 198 L107 162 Z" />
                  <path d="M153 160 L157 198 L137 198 L133 162 Z" />
                  <path d="M83 198 L81 232 L103 232 L103 198 Z" />
                  <path d="M137 198 L137 232 L159 232 L157 198 Z" />
                  <ellipse cx="92" cy="236" rx="12" ry="5" />
                  <ellipse cx="148" cy="236" rx="12" ry="5" />
                </g>

                {/* Region dots */}
                {regions.map((r) => (
                  <g key={r.id} onClick={() => setActive(r)} style={{ cursor: "pointer" }}>
                    {active.id === r.id && (
                      <motion.circle cx={r.cx} cy={r.cy} r={r.r + 8} fill="none"
                        stroke="#C4622D" strokeWidth="1"
                        initial={{ opacity: 1, r: r.r + 5 }}
                        animate={{ opacity: 0, r: r.r + 16 }}
                        transition={{ duration: 1.5, repeat: Infinity }} />
                    )}
                    <motion.circle cx={r.cx} cy={r.cy} r={r.r}
                      fill={active.id === r.id ? "#C4622D" : "#1C3A2E"}
                      fillOpacity={active.id === r.id ? 0.25 : 0.12}
                      stroke={active.id === r.id ? "#C4622D" : "#1C3A2E"}
                      strokeWidth={active.id === r.id ? 2 : 1.5}
                      whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }} />
                    <text x={r.cx} y={r.cy + 1} textAnchor="middle" dominantBaseline="middle"
                      fill={active.id === r.id ? "#C4622D" : "#1C3A2E"}
                      fontSize="5.5" fontFamily="'Space Grotesk', sans-serif" fontWeight="600"
                      style={{ pointerEvents: "none" }}>
                      {r.label}
                    </text>
                  </g>
                ))}
              </svg>
            </motion.div>
          </div>

          {/* Right — info panel */}
          <AnimatePresence mode="wait">
            <motion.div key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="bg-[#1C3A2E] rounded-3xl p-8 lg:p-10 text-[#F5F0E8] sticky top-28"
            >
              <div className="mb-6 pb-6 border-b border-[#3D7A5C]/40">
                <div className="text-[#C4622D] font-sans text-xs tracking-widest uppercase mb-2">Selected Region</div>
                <h3 className="font-serif text-3xl font-bold">{active.label}</h3>
              </div>

              <div className="space-y-7">
                <div>
                  <h4 className="text-[#C4622D] font-sans text-xs tracking-widest uppercase font-semibold mb-3">Common Conditions</h4>
                  <div className="flex flex-wrap gap-2">
                    {active.conditions.map(c => (
                      <span key={c} className="bg-[#2D5A44] text-[#D4C5A9] text-xs font-sans px-3 py-1.5 rounded-full">{c}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-[#C4622D] font-sans text-xs tracking-widest uppercase font-semibold mb-3">Typical Symptoms</h4>
                  <ul className="space-y-2">
                    {active.symptoms.map(s => (
                      <li key={s} className="flex items-start gap-2 text-[#D4C5A9] text-sm font-sans">
                        <ChevronRight size={14} className="text-[#C4622D] shrink-0 mt-0.5" />{s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[#C4622D] font-sans text-xs tracking-widest uppercase font-semibold mb-3">Treatment Approach</h4>
                  <ul className="space-y-2">
                    {active.treatments.map(t => (
                      <li key={t} className="flex items-center gap-2 text-[#D4C5A9] text-sm font-sans">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C4622D] shrink-0" />{t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a href="#contact"
                className="mt-8 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#C4622D] text-[#F5F0E8] font-sans font-semibold text-sm hover:bg-[#E07A45] transition-colors">
                Book {active.label} Treatment <ChevronRight size={15} />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
