"use client";
import { Phone, Mail, MapPin, Heart } from "lucide-react";

const links = ["About", "Services", "Conditions", "Process", "Stories", "Contact"];
const services = ["Sports Injury Rehab", "Post-Surgical Recovery", "Pain Management", "Stroke Rehab", "Mobility Training", "Home-Based Therapy"];

export default function Footer() {
  return (
    <footer className="bg-[#0E2219] border-t border-[#1C3A2E]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#C4622D]/20 border border-[#C4622D]/30 flex items-center justify-center">
                <span className="font-serif font-bold text-[#C4622D] text-base">M</span>
              </div>
              <div>
                <div className="font-serif font-bold text-[#F5F0E8] text-sm">Mahlon Obama</div>
                <div className="text-[#C4622D] font-sans text-xs tracking-widest">Physiotherapist</div>
              </div>
            </div>
            <p className="text-[#D4C5A9]/50 font-sans text-sm leading-relaxed mb-6">
              Evidence-based physiotherapy in Karen, Nairobi. Restoring movement. Improving lives.
            </p>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-[#F5F0E8] text-xs tracking-widest uppercase mb-5">Navigation</h4>
            <ul className="space-y-3">
              {links.map(l => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="text-[#D4C5A9]/50 font-sans text-sm hover:text-[#C4622D] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-[#F5F0E8] text-xs tracking-widest uppercase mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s}><a href="#services" className="text-[#D4C5A9]/50 font-sans text-sm hover:text-[#C4622D] transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-[#F5F0E8] text-xs tracking-widest uppercase mb-5">Contact</h4>
            <ul className="space-y-4">
              {[
                { icon: Phone, val: "+254 729 761 362" },
                { icon: Mail, val: "Mahlonobama@gmail.com" },
                { icon: MapPin, val: "Karen, Nairobi, Kenya" },
              ].map(({ icon: Icon, val }) => (
                <li key={val} className="flex items-start gap-2.5">
                  <Icon size={13} className="text-[#C4622D] shrink-0 mt-0.5" />
                  <span className="text-[#D4C5A9]/50 font-sans text-sm">{val}</span>
                </li>
              ))}
            </ul>
            <a href="https://wa.me/254729761362?text=Hello%20Mahlon%2C%20I%20would%20like%20to%20book%20a%20consultation"
              target="_blank"
              className="mt-6 flex items-center justify-center py-3 rounded-xl border border-[#C4622D]/30 text-[#C4622D] text-sm font-sans font-semibold hover:bg-[#C4622D]/10 transition-colors">
              Book via WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-[#1C3A2E] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#D4C5A9]/30 text-xs font-sans">© {new Date().getFullYear()} Mahlon Obama Physiotherapy. All rights reserved.</p>
          <p className="text-[#D4C5A9]/30 text-xs font-sans flex items-center gap-1">
            Built with <Heart size={10} className="text-[#C4622D] fill-[#C4622D]" /> for better health in Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}
