"use client";

import Link from "next/link";
import { Flame, MapPin, Phone, Mail, Clock, ArrowUpRight, Globe, Heart, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-20 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* ── Top CTA Banner ── */}
        <div className="bg-gradient-to-r from-[#FF6B35]/10 to-[#FFC857]/5 border border-white/5 rounded-[2.5rem] p-8 sm:p-12 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">Ready to Experience the Flavors?</h3>
            <p className="text-gray-400 text-sm font-medium">Reserve your table or order directly from our menu.</p>
          </div>
          <Link href="/menu">
            <button className="group bg-white text-black px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-[#FF6B35] hover:text-white transition-all duration-500 flex items-center gap-2 whitespace-nowrap">
              View Menu <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </Link>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-orange-600 to-amber-600 p-2.5 rounded-full shadow-[0_0_20px_rgba(234,88,12,0.3)]">
                <Flame size={20} className="text-white fill-white/20" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold tracking-tight text-white leading-none">
                  SPICE <span className="text-orange-500 font-light italic">ROUTE</span>
                </h2>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed font-medium max-w-xs">
              A curated culinary voyage through the royal kitchens of India, reimagined for the modern palate.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">Navigate</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Our Menu" },
                { href: "/order", label: "My Order" },
                { href: "/checkout", label: "Checkout" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-500 hover:text-white text-sm font-medium transition-colors flex items-center gap-2 group">
                    <span className="h-px w-0 group-hover:w-4 bg-[#FF6B35] transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-[#FF6B35] mt-0.5 shrink-0" />
                <span className="text-gray-500 text-sm font-medium">Dombivli East, Maharashtra, India</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="text-[#FF6B35] shrink-0" />
                <span className="text-gray-500 text-sm font-medium">+91 98XXX XXXXX</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={16} className="text-[#FF6B35] shrink-0" />
                <span className="text-gray-500 text-sm font-medium">hello@spiceroute.in</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-[#FF6B35]" />
                <span className="text-gray-500 text-sm font-medium">Mon - Fri: 11 AM – 11 PM</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-[#FF6B35]" />
                <span className="text-gray-500 text-sm font-medium">Sat - Sun: 10 AM – 12 AM</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-8">
              {[
                { icon: <Globe size={18} />, label: "Website" },
                { icon: <Heart size={18} />, label: "Likes" },
                { icon: <MessageCircle size={18} />, label: "Chat" },
              ].map((social) => (
                <button key={social.label} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#FF6B35] hover:border-[#FF6B35] transition-all duration-300">
                  {social.icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Spice Route. All rights reserved.
          </p>
          <p className="text-gray-700 text-[10px] font-bold uppercase tracking-widest">
            Demo Project — No Real Orders
          </p>
        </div>
      </div>
    </footer>
  );
}