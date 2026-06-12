"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown, Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";

const faqs = [
  { q: "Do I need a doctor's referral?", a: "No referral is required. You can book directly. If you have existing reports or imaging, please bring them along." },
  { q: "How many sessions will I need?", a: "Acute injuries may resolve in 3–6 sessions. Chronic or complex conditions may need 10–20 sessions. Mahlon will give you an honest timeline after your initial assessment." },
  { q: "What conditions do you treat?", a: "Mahlon treats musculoskeletal, neurological, and sports conditions — back/neck pain, sports injuries, post-surgical rehab, stroke recovery, joint pain, headaches, and more." },
  { q: "Do you offer home visits?", a: "Yes — home visits are available across Nairobi, ideal for post-op patients, elderly clients, or those who prefer in-home treatment. Location-based charges may apply." },
  { q: "What should I wear?", a: "Comfortable, loose-fitting clothing. Shorts for lower limb conditions, a vest for upper body treatment." },
  { q: "Do you treat children?", a: "Yes. Paediatric physiotherapy is available for developmental conditions, sports injuries, and postural issues." },
  { q: "How long is each session?", a: "Initial assessments: 60–75 minutes. Follow-up sessions: 45–60 minutes." },
  { q: "What payment methods do you accept?", a: "M-Pesa, cash, bank transfer, and select corporate medical insurance. Confirm your cover in advance." },
];

export default function FaqAndContact() {
  const [open, setOpen] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", condition: "", message: "" });
  const [sent, setSent] = useState(false);
  const faqRef = useRef(null);
  const contactRef = useRef(null);
  const faqInView = useInView(faqRef, { once: true });
  const contactInView = useInView(contactRef, { once: true });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      {/* FAQ */}
      <section id="faq" className="py-28 bg-[#F5F0E8]">
        <div ref={faqRef} className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, y: 15 }} animate={faqInView ? { opacity: 1, y: 0 } : {}}
                className="inline-block bg-[#1C3A2E]/10 rounded-full px-4 py-1.5 mb-6">
                <span className="text-[#1C3A2E] font-sans text-xs tracking-widest uppercase font-semibold">FAQ</span>
              </motion.div>
              <motion.h2 initial={{ opacity: 0, y: 30 }} animate={faqInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                className="font-serif text-5xl font-bold text-[#1C3A2E] leading-[1.1] mb-6">
                Common<br /><span className="italic text-[#C4622D]">Questions</span>
              </motion.h2>
              <p className="text-[#6B6560] font-sans leading-relaxed">
                Can't find your question? Call Mahlon directly on{" "}
                <a href="tel:+254729761362" className="text-[#C4622D] font-semibold">+254 729 761 362</a>.
              </p>
            </div>

            <div className="lg:col-span-3 divide-y divide-[#D4C5A9]">
              {faqs.map((faq, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={faqInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.05 * i }}
                >
                  <button onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-start justify-between gap-4 py-5 text-left group">
                    <span className={`font-sans font-semibold text-base transition-colors ${open === i ? "text-[#C4622D]" : "text-[#1C3A2E] group-hover:text-[#C4622D]"}`}>
                      {faq.q}
                    </span>
                    <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="shrink-0 mt-0.5">
                      <ChevronDown size={18} className={open === i ? "text-[#C4622D]" : "text-[#6B6560]"} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                        <p className="pb-5 text-[#6B6560] font-sans text-sm leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 bg-[#1C3A2E]">
        <div ref={contactRef} className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={contactInView ? { opacity: 1, y: 0 } : {}}
              className="inline-block bg-[#C4622D]/20 border border-[#C4622D]/30 rounded-full px-4 py-1.5 mb-5">
              <span className="text-[#C4622D] font-sans text-xs tracking-widest uppercase font-semibold">Get In Touch</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={contactInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl font-bold text-[#F5F0E8] leading-[1.1]">
              Start your<br /><span className="italic text-[#C4622D]">recovery today</span>
            </motion.h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Info */}
            <motion.div initial={{ opacity: 0, x: -25 }} animate={contactInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-5">
              {[
                { icon: Phone, label: "Phone / WhatsApp", val: "+254 729 761 362", href: "tel:+254729761362" },
                { icon: Mail, label: "Email", val: "Mahlonobama@gmail.com", href: "mailto:Mahlonobama@gmail.com" },
                { icon: MapPin, label: "Location", val: "Karen, Nairobi, Kenya", href: "#" },
                { icon: Clock, label: "Hours", val: "Mon–Sat: 7am – 7pm", href: "#" },
              ].map(({ icon: Icon, label, val, href }) => (
                <a key={label} href={href}
                  className="flex items-center gap-4 bg-[#2D5A44]/50 border border-[#3D7A5C]/30 rounded-2xl px-5 py-4 hover:border-[#C4622D]/50 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-[#C4622D]/15 flex items-center justify-center shrink-0 group-hover:bg-[#C4622D]/25 transition-colors">
                    <Icon size={17} className="text-[#C4622D]" />
                  </div>
                  <div>
                    <div className="text-[#D4C5A9]/60 font-sans text-xs tracking-widest uppercase">{label}</div>
                    <div className="text-[#F5F0E8] font-sans font-semibold text-sm mt-0.5">{val}</div>
                  </div>
                </a>
              ))}

              <a href="https://wa.me/254729761362?text=Hello%20Mahlon%2C%20I%20would%20like%20to%20book%20a%20consultation"
                target="_blank"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-[#25D366] text-white font-sans font-bold hover:bg-[#20bc58] transition-colors">
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-[#3D7A5C]/30 h-36 bg-[#2D5A44]/30 flex flex-col items-center justify-center gap-2">
                <MapPin size={22} className="text-[#C4622D]" />
                <div className="text-[#D4C5A9] text-sm font-sans">Karen, Nairobi</div>
                <a href="https://maps.google.com/?q=Karen,Nairobi,Kenya" target="_blank"
                  className="text-[#C4622D] text-xs hover:underline">View on Google Maps →</a>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 25 }} animate={contactInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}
              className="lg:col-span-3 bg-[#F5F0E8] rounded-3xl p-8 md:p-10">
              <h3 className="font-serif text-2xl font-bold text-[#1C3A2E] mb-1">Send a Message</h3>
              <p className="text-[#6B6560] font-sans text-sm mb-8">Mahlon replies within 24 hours.(Whatsapp preffered)</p>

              <AnimatePresence>
                {sent ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-14">
                    <div className="w-16 h-16 rounded-full bg-[#1C3A2E]/10 flex items-center justify-center mx-auto mb-4">
                      <Send size={24} className="text-[#1C3A2E]" />
                    </div>
                    <h4 className="font-serif font-bold text-[#1C3A2E] text-xl mb-2">Message Sent</h4>
                    <p className="text-[#6B6560] text-sm font-sans">Mahlon will be in touch shortly.</p>
                  </motion.div>
                ) : (
                  <motion.form onSubmit={submit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      {[{ f: "name", ph: "Your full name" }, { f: "email", ph: "your@email.com" }].map(({ f, ph }) => (
                        <div key={f}>
                          <label className="block text-[#1C3A2E] font-sans text-xs uppercase tracking-widest font-semibold mb-2 capitalize">{f}</label>
                          <input type={f === "email" ? "email" : "text"} placeholder={ph} required
                            value={(form as Record<string, string>)[f]}
                            onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                            className="w-full bg-[#EDE8DB] border border-[#D4C5A9] rounded-xl px-4 py-3 text-[#1C3A2E] text-sm placeholder:text-[#6B6560]/50 focus:outline-none focus:border-[#C4622D] transition-colors" />
                        </div>
                      ))}
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      {[
                        { f: "phone", ph: "+254 700 000 000", label: "Phone" },
                        { f: "condition", ph: "e.g. Back pain, sports injury", label: "Condition" },
                      ].map(({ f, ph, label }) => (
                        <div key={f}>
                          <label className="block text-[#1C3A2E] font-sans text-xs uppercase tracking-widest font-semibold mb-2">{label}</label>
                          <input type="text" placeholder={ph}
                            value={(form as Record<string, string>)[f]}
                            onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                            className="w-full bg-[#EDE8DB] border border-[#D4C5A9] rounded-xl px-4 py-3 text-[#1C3A2E] text-sm placeholder:text-[#6B6560]/50 focus:outline-none focus:border-[#C4622D] transition-colors" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="block text-[#1C3A2E] font-sans text-xs uppercase tracking-widest font-semibold mb-2">Message</label>
                      <textarea rows={4} placeholder="Tell Mahlon about your condition and goals..." required
                        value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                        className="w-full bg-[#EDE8DB] border border-[#D4C5A9] rounded-xl px-4 py-3 text-[#1C3A2E] text-sm placeholder:text-[#6B6560]/50 focus:outline-none focus:border-[#C4622D] transition-colors resize-none" />
                    </div>
                    <button type="submit"
                      className="group flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-[#1C3A2E] text-[#F5F0E8] font-sans font-bold hover:bg-[#2D5A44] transition-colors">
                      Send Message <Send size={15} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
