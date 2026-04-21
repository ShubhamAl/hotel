"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { ShoppingBag, Menu, X, Flame, MapPin, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home", sub: "The Beginning" },
  { href: "/menu", label: "Menu", sub: "Authentic Flavors" },
  { href: "/order", label: "My Order", sub: "Your Selection" },
  { href: "/checkout", label: "Checkout", sub: "Final Step" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { getTotalItems, toggleCart } = useCartStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[999] px-4 py-5 sm:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between transition-all duration-500">
            
            {/* --- Premium Logo Section --- */}
            <Link href="/" className="group flex items-center gap-4">
              <div className="relative h-12 w-12 flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-orange-500/30 rounded-full border-dashed" 
                />
                <div className="bg-gradient-to-br from-orange-600 to-amber-600 p-2.5 rounded-full shadow-[0_0_20px_rgba(234,88,12,0.4)] group-hover:scale-110 transition-transform duration-500">
                  <Flame size={22} className="text-white fill-white/20" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-serif font-bold tracking-tight text-white leading-none">
                  SPICE <span className="text-orange-500 font-light italic">ROUTE</span>
                </h1>
                <p className="text-[10px] tracking-[0.4em] uppercase text-orange-200/40 font-bold">Fine Dining</p>
              </div>
            </Link>

            {/* --- Glassmorphism Desktop Menu --- */}
            <div className={`hidden lg:flex items-center gap-2 p-1.5 rounded-full border transition-all duration-500 ${
              isScrolled ? "bg-black/40 backdrop-blur-2xl border-white/10" : "bg-transparent border-transparent"
            }`}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-6 py-2.5 text-[11px] font-black uppercase tracking-widest transition-colors ${
                    pathname === link.href ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {pathname === link.href && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-orange-600 rounded-full shadow-[0_5px_15px_rgba(234,88,12,0.3)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* --- Action Center --- */}
            <div className="flex items-center gap-4">
              <button
                onClick={toggleCart}
                className="relative group bg-white text-black p-3 sm:px-6 sm:py-3 rounded-full flex items-center gap-2 hover:bg-orange-600 hover:text-white transition-all duration-500 shadow-2xl active:scale-95"
              >
                <ShoppingBag size={18} />
                <span className="hidden sm:block text-xs font-black uppercase tracking-tighter">My Basket</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white group-hover:border-orange-600">
                    {totalItems}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- Fullscreen Menu with Modern Grid Layout --- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[1001] bg-[#080808] flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-8 border-b border-white/5">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-orange-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Dombivli, Maharashtra</span>
              </div>
              <button 
                onClick={() => setMobileOpen(false)}
                className="p-4 rounded-full bg-white/5 text-white"
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 flex flex-col justify-center px-10 gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group block"
                  >
                    <p className="text-orange-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">{link.sub}</p>
                    <div className="flex items-center justify-between">
                      <span className={`text-5xl font-serif font-bold ${pathname === link.href ? "text-white" : "text-white/40"}`}>
                        {link.label}
                      </span>
                      <ArrowRight className="text-orange-500 opacity-0 group-hover:opacity-100 transition-all -translate-x-5 group-hover:translate-x-0" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Footer / Contact Info */}
            <div className="p-10 bg-white/5 border-t border-white/10 grid grid-cols-2 gap-4">
              <div>
                <span className="block text-[10px] uppercase text-gray-500 font-bold mb-2">Book a Table</span>
                <p className="text-white text-sm font-bold">+91 98XXX XXXXX</p>
              </div>
              <div className="text-right">
                <span className="block text-[10px] uppercase text-gray-500 font-bold mb-2">Socials</span>
                <div className="flex justify-end gap-4 text-white/60 text-xs">
                  <span>IG</span>
                  <span>FB</span>
                  <span>TW</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}