"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { ShoppingBag, Menu, X, Flame, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "My Order" },
  { href: "/checkout", label: "Checkout" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { getTotalItems, toggleCart } = useCartStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const totalItems = getTotalItems();

  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Dynamic values based on scroll
  const navPadding = useTransform(scrollY, [0, 50], ["24px", "12px"]);
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(0, 0, 0, 0)", "rgba(10, 10, 10, 0.8)"]
  );

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <>
      <motion.nav
        style={{ paddingTop: navPadding, paddingBottom: navPadding }}
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            className={`flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-500 ${scrolled
                ? "bg-black/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
                : "bg-transparent"
              }`}
          >
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-3 group relative">
              <div className="relative">
                <div className="absolute inset-0 bg-[#FF6B35] blur-md opacity-0 group-hover:opacity-40 transition-opacity" />
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF6B35] via-[#FF6B35] to-[#FFC857] flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform duration-300">
                  <Flame size={20} className="text-white fill-current" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  SPICE<span className="text-[#FF6B35]">ROUTE</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A9A9A] font-bold">Kitchen & Bar</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center bg-white/5 rounded-full p-1 border border-white/5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-6 py-2 text-sm font-semibold transition-colors duration-300 ${isActive ? "text-white" : "text-gray-400 hover:text-gray-200"
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-[#FF6B35] rounded-full -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleCart}
                className="group relative flex items-center gap-2 bg-white text-black hover:bg-[#FF6B35] hover:text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 active:scale-95"
              >
                <ShoppingBag size={18} className="transition-transform group-hover:-translate-y-0.5" />
                <span className="hidden sm:inline">Cart</span>
                {mounted && totalItems > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-black text-white text-[10px] rounded-md">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Improved Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 mt-2 px-4 md:hidden"
            >
              <div className="bg-black/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 shadow-2xl">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={link.href}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-5 py-4 rounded-2xl text-lg font-medium ${pathname === link.href
                            ? "bg-[#FF6B35] text-white"
                            : "bg-white/5 text-gray-300 hover:bg-white/10"
                          }`}
                      >
                        {link.label}
                        <ArrowRight size={16} className={pathname === link.href ? "opacity-100" : "opacity-0"} />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}