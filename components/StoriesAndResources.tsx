"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, BookOpen, Clock, ArrowUpRight, Quote } from "lucide-react";

const stories = [
  { init: "SN", name: "Sarah N.", age: 34, cond: "ACL Reconstruction",
    quote: "Mahlon didn't just fix my knee — he rebuilt my confidence. Back on the pitch and better than before.",
    challenge: "Tore her ACL during football. Told she might never play again.",
    treatment: "12-week post-surgical rehab with progressive loading and neuromuscular control.",
    outcome: "Returned to competitive football at full capacity within 14 weeks.", color: "#1C3A2E" },
  { init: "JK", name: "James K.", age: 52, cond: "Chronic Lower Back Pain",
    quote: "Six years of suffering ended in two months. I wish I had found Mahlon sooner.",
    challenge: "Debilitating back pain for 6 years, limiting work and family life.",
    treatment: "Core rehab, dry needling, and pain neuroscience education.",
    outcome: "90% pain reduction in 8 weeks. Returned to hiking and gardening.", color: "#C4622D" },
  { init: "AW", name: "Amina W.", age: 67, cond: "Stroke Rehabilitation",
    quote: "My mother is walking again. No words can express our gratitude.",
    challenge: "Significant left-sided weakness after stroke, couldn't walk independently.",
    treatment: "Intensive home-based neurological physiotherapy, motor relearning, gait training.",
    outcome: "Independent walking regained within 3 months.", color: "#2D5A44" },
];

const resources = [
  { title: "The Complete Guide to Lower Back Pain", tag: "Back Health", time: "8 min", emoji: "🔬", featured: true },
  { title: "Posture Correction: Daily Habits That Work", tag: "Posture", time: "5 min", emoji: "🧘" },
  { title: "Sports Injury Prevention Strategies", tag: "Sports", time: "6 min", emoji: "⚽" },
  { title: "5 Stretches Every Office Worker Needs", tag: "Mobility", time: "4 min", emoji: "🖥️" },
  { title: "What to Do Between Physio Sessions", tag: "Recovery", time: "5 min", emoji: "💪" },
];

export default function StoriesAndResources() {
  const [cur, setCur] = useState(0);
  const sRef = useRef(null);
  const rRef = useRef(null);
  const sInView = useInView(sRef, { once: true });
  const rInView = useInView(rRef, { once: true });
  const story = stories[cur];

  return (
    <>
      {/* Stories */}
      <section id="stories" className="py-28 bg-[#F5F0E8]">
        <div ref={sRef} className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={sInView ? { opacity: 1, y: 0 } : {}}
                className="inline-block bg-[#1C3A2E]/10 rounded-full px-4 py-1.5 mb-5">
                <span className="text-[#1C3A2E] font-sans text-xs tracking-widest uppercase font-semibold">Patient Stories</span>
              </motion.div>
              <motion.h2 initial={{ opacity: 0, y: 30 }} animate={sInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl font-bold text-[#1C3A2E] leading-[1.1]">
                Real people.<br /><span className="italic text-[#C4622D]">Real results.</span>
              </motion.h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setCur(c => c === 0 ? stories.length - 1 : c - 1)}
                className="w-11 h-11 rounded-full border-2 border-[#1C3A2E] flex items-center justify-center hover:bg-[#1C3A2E] hover:text-[#F5F0E8] transition-colors text-[#1C3A2E]">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => setCur(c => c === stories.length - 1 ? 0 : c + 1)}
                className="w-11 h-11 rounded-full border-2 border-[#1C3A2E] flex items-center justify-center hover:bg-[#1C3A2E] hover:text-[#F5F0E8] transition-colors text-[#1C3A2E]">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={cur}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-5 gap-6"
            >
              {/* Big quote card */}
              <div className="lg:col-span-3 bg-[#1C3A2E] rounded-3xl p-10 flex flex-col justify-between min-h-72">
                <Quote size={36} className="text-[#C4622D]/40 mb-6" />
                <p className="font-serif italic text-[#F5F0E8] text-2xl md:text-3xl leading-snug flex-1">
                  "{story.quote}"
                </p>
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#3D7A5C]/40">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-white text-sm"
                    style={{ background: story.color }}>
                    {story.init}
                  </div>
                  <div>
                    <div className="font-sans font-semibold text-[#F5F0E8]">{story.name}</div>
                    <div className="text-[#D4C5A9]/70 text-sm font-sans">{story.cond} · Age {story.age}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5">{[...Array(5)].map((_,i) => <span key={i} className="text-[#C4622D] text-sm">★</span>)}</div>
                </div>
              </div>

              {/* 3 detail cards */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                {[
                  { label: "The Challenge", text: story.challenge, accent: "#C4622D" },
                  { label: "The Treatment", text: story.treatment, accent: "#3D7A5C" },
                  { label: "The Outcome", text: story.outcome, accent: "#C4622D" },
                ].map(item => (
                  <div key={item.label} className="bg-[#EDE8DB] rounded-2xl p-5 border border-[#D4C5A9] flex-1">
                    <div className="font-sans text-xs tracking-widest uppercase font-semibold mb-2" style={{ color: item.accent }}>{item.label}</div>
                    <p className="text-[#6B6560] font-sans text-sm leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {stories.map((_, i) => (
              <button key={i} onClick={() => setCur(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === cur ? "w-8 bg-[#C4622D]" : "w-1.5 bg-[#D4C5A9]"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section id="resources" className="py-28 bg-[#EDE8DB]">
        <div ref={rRef} className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={rInView ? { opacity: 1, y: 0 } : {}}
                className="inline-block bg-[#1C3A2E]/10 rounded-full px-4 py-1.5 mb-5">
                <span className="text-[#1C3A2E] font-sans text-xs tracking-widest uppercase font-semibold">Resource Centre</span>
              </motion.div>
              <motion.h2 initial={{ opacity: 0, y: 30 }} animate={rInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl font-bold text-[#1C3A2E] leading-[1.1]">
                Free guides &<br /><span className="italic text-[#C4622D]">resources</span>
              </motion.h2>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Featured */}
            <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="lg:col-span-2 bg-[#1C3A2E] rounded-3xl p-10 flex flex-col justify-between group cursor-pointer hover:bg-[#2D5A44] transition-colors min-h-72">
              <div className="flex items-start justify-between">
                <span className="text-4xl">{resources[0].emoji}</span>
                <div className="flex items-center gap-2">
                  <span className="bg-[#C4622D]/20 text-[#C4622D] text-xs font-sans px-3 py-1 rounded-full">{resources[0].tag}</span>
                  <div className="flex items-center gap-1 text-[#D4C5A9]/60 text-xs font-sans"><Clock size={11} />{resources[0].time}</div>
                </div>
              </div>
              <div>
                <span className="text-[#C4622D] font-sans text-xs tracking-widest uppercase font-semibold">Featured Article</span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#F5F0E8] mt-2 mb-4 leading-snug group-hover:text-[#C4622D] transition-colors">{resources[0].title}</h3>
                <div className="flex items-center gap-1 text-[#D4C5A9]/60 text-sm font-sans group-hover:text-[#C4622D] group-hover:gap-2 transition-all">
                  Read Guide <ArrowUpRight size={14} />
                </div>
              </div>
            </motion.div>

            <div className="flex flex-col gap-4">
              {resources.slice(1).map((r, i) => (
                <motion.div key={r.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-[#F5F0E8] rounded-2xl p-5 flex items-center gap-4 border border-[#D4C5A9] hover:border-[#C4622D]/40 cursor-pointer group transition-colors">
                  <span className="text-xl shrink-0">{r.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-sans font-medium text-[#1C3A2E] text-sm group-hover:text-[#C4622D] transition-colors truncate">{r.title}</div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-[#6B6560] font-sans">
                      <span>{r.tag}</span><span>·</span><span>{r.time}</span>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-[#D4C5A9] group-hover:text-[#C4622D] transition-colors shrink-0" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
