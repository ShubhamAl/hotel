"use client";

import Link from "next/link";
import { Flame, MapPin, Phone, Clock, ArrowUpRight, Mail } from "lucide-react";
import { motion } from "framer-motion";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] overflow-hidden border-t border-white/5 mt-20">
      {/* Decorative background element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#FF6B35]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">

          {/* Brand & Newsletter Section */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-3 group w-fit">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FFC857] flex items-center justify-center shadow-[0_0_20px_rgba(255,107,53,0.3)] group-hover:scale-105 transition-transform">
                  <Flame size={24} className="text-white fill-current" />
                </div>
                <div>
                  <span className="text-2xl font-black tracking-tight text-white uppercase">
                    Spice<span className="text-[#FF6B35]">Route</span>
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#666] font-bold">Modern Indian Kitchen</p>
                </div>
              </Link>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md font-medium">
                Elevating heritage Indian flavors into a contemporary dining experience. Join us on a journey of spice and soul.
              </p>
            </div>

            <div className="flex gap-4">
              {[
                { Icon: InstagramIcon, label: "Instagram" },
                { Icon: FacebookIcon, label: "Facebook" },
                { Icon: TwitterIcon, label: "X" }
              ].map(({ Icon, label }, i) => (
                <motion.button
                  key={i}
                  whileHover={{ y: -4 }}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#FF6B35] hover:border-[#FF6B35] transition-all duration-300"
                  aria-label={label}
                >
                  <Icon />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.2em] mb-8">Navigation</h4>
            <ul className="grid grid-cols-1 gap-4">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Our Menu" },
                { href: "/order", label: "Order History" },
                { href: "/checkout", label: "Checkout" },
                { href: "/about", label: "Our Story" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-gray-400 hover:text-white transition-colors duration-300 font-medium"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} className="ml-1 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 rounded-[2rem] p-8 space-y-6">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.2em]">Contact & Location</h4>
            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[#FF6B35]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Find Us</p>
                  <p className="text-gray-400 text-sm leading-snug mt-1">12, Flavour Street, Bandra West,<br />Mumbai — 400050</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#FF6B35]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Call Us</p>
                  <p className="text-gray-400 text-sm mt-1">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-[#FF6B35]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Hours</p>
                  <p className="text-gray-400 text-sm mt-1">Open daily: 11:00 AM – 11:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p className="text-gray-600 text-[11px] font-medium tracking-wide">
              © {new Date().getFullYear()} SPICE ROUTE. CRAFTED BY SHUBHAM ALANDKAR.
            </p>
            <div className="hidden md:block w-1 h-1 rounded-full bg-gray-800" />
            <p className="text-gray-600 text-[11px] uppercase font-bold tracking-widest">Mumbai, India</p>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.02] border border-white/5">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-2 h-2 rounded-full bg-[#4CAF50] animate-ping" />
              <span className="relative w-2 h-2 rounded-full bg-[#4CAF50]" />
            </div>
            <span className="text-gray-400 text-[10px] font-black uppercase tracking-tighter">Live Demo Environment</span>
          </div>
        </div>
      </div>

      {/* Subtle radial glow */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#FF6B35]/10 blur-[120px] pointer-events-none rounded-full" />
    </footer>
  );
}