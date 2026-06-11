"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  { num: "01", title: "Consultation", desc: "A relaxed conversation about your history, pain, lifestyle, and goals — building the foundation." },
  { num: "02", title: "Assessment", desc: "Thorough biomechanical and movement analysis to find root causes, not just symptoms." },
  { num: "03", title: "Personalised Plan", desc: "A structured recovery roadmap built specifically for your body and timeline." },
  { num: "04", title: "Treatment", desc: "Hands-on therapy, targeted exercises, and progressive loading — all evidence-based." },
  { num: "05", title: "Monitoring", desc: "Regular progress checks and plan adjustments to keep your recovery on track." },
  { num: "06", title: "Follow-Up", desc: "Long-term strategies to maintain your gains and prevent recurrence." },
];

const stats = [
  { val: 100, suffix: "+", label: "Satisfied Clients" },
  { val: 2, suffix: "+", label: "Years Experience" },
  { val: 95, suffix: "%", label: "Satisfaction Rate" },
  { val: 300, suffix: "+", label: "Sessions Delivered" },
];

function Counter({ val, suffix }: { val: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const timer = setInterval(() => {
      start += val / 80;
      if (start >= val) { setCount(val); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 20);
    return () => clearInterval(timer);
  }, [inView, val]);
  return <span ref={ref} className="font-serif text-5xl md:text-6xl font-bold text-[#1C3A2E]">{count}{suffix}</span>;
}

export default function JourneyAndStats() {
  const journeyRef = useRef(null);
  const statsRef = useRef(null);
  const journeyInView = useInView(journeyRef, { once: true });
  const statsInView = useInView(statsRef, { once: true });

  return (
    <>
      {/* Journey */}
      <section id="journey" className="py-28 bg-[#EDE8DB]">
        <div className="max-w-7xl mx-auto px-6" ref={journeyRef}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={journeyInView ? { opacity: 1, y: 0 } : {}}
                className="inline-block bg-[#1C3A2E]/10 rounded-full px-4 py-1.5 mb-5">
                <span className="text-[#1C3A2E] font-sans text-xs tracking-widest uppercase font-semibold"></span>
              </motion.div>
              <motion.h2 initial={{ opacity: 0, y: 30 }} animate={journeyInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl font-bold text-[#1C3A2E] leading-[1.1]">
                Your recovery<br /><span className="italic text-[#C4622D]">roadmap</span>
              </motion.h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={journeyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.08 * i }}
                className="group p-7 bg-[#F5F0E8] rounded-2xl border border-[#D4C5A9] hover:border-[#C4622D]/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="font-serif text-4xl font-bold text-[#C4622D]/20 group-hover:text-[#C4622D]/40 transition-colors">{step.num}</span>
                  <div className="w-2 h-2 rounded-full bg-[#C4622D] mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-sans font-semibold text-[#1C3A2E] text-lg mb-2">{step.title}</h3>
                <p className="text-[#6B6560] font-sans text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#1C3A2E]">
        <div ref={statsRef} className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <Counter val={s.val} suffix={s.suffix} />
                <div className="text-[#D4C5A9]/70 font-sans text-sm mt-2 tracking-wide">{s.label}</div>
                <div className="mt-3 h-px w-10 mx-auto bg-[#C4622D]/40" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
