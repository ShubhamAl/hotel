"use client";

import { useCartStore } from "@/store/useCartStore";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag, Receipt, ChevronLeft } from "lucide-react";
import Footer from "@/components/Footer";

export default function OrderPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();
  const total = getTotalPrice();
  const count = getTotalItems();

  const gst = Math.round(total * 0.05);
  const grandTotal = total + gst;

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF6B35]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-24">
        
        {/* ── HEADER ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div className="space-y-2">
            <Link href="/menu" className="inline-flex items-center gap-2 text-[#FF6B35] font-black uppercase tracking-widest text-[10px] mb-3 sm:mb-4 hover:gap-3 transition-all">
              <ChevronLeft size={14} /> Continue Exploring
            </Link>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">Your <span className="text-[#FF6B35] not-italic">Order</span></h1>
            <div className="flex items-center gap-3 mt-3 sm:mt-4">
              <div className="h-px w-8 bg-white/20" />
              <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                {count} {count === 1 ? "Item" : "Items"} Curated
              </p>
            </div>
          </div>
        </div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 sm:py-32 text-center px-4"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[2rem] sm:rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center mb-6 sm:mb-8">
              <ShoppingBag size={36} className="text-gray-700" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter italic mb-3 sm:mb-4">Nothing here yet</h2>
            <p className="text-gray-500 text-sm max-w-xs mx-auto mb-8 sm:mb-10 font-medium leading-relaxed">
              Your selection is currently empty. Visit our menu to start your culinary journey.
            </p>
            <Link href="/menu">
              <button className="bg-[#FF6B35] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] sm:text-xs shadow-xl shadow-[#FF6B35]/20 hover:scale-105 transition-all">
                Browse Menu <ArrowRight size={16} className="inline ml-2" />
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* ── ITEMS LIST ── */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <AnimatePresence mode="popLayout">
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="group flex gap-4 sm:gap-6 bg-white/[0.03] border border-white/5 rounded-[1.5rem] sm:rounded-[2.5rem] p-3.5 sm:p-5 hover:bg-white/[0.06] transition-all"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl overflow-hidden shrink-0 border border-white/10">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="96px"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0 sm:py-1">
                      <div className="flex items-start justify-between gap-2 sm:gap-4">
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                             <span className={`w-2 h-2 rounded-full shrink-0 ${item.veg ? "bg-[#4CAF50]" : "bg-[#F44336]"}`} />
                             <h3 className="text-white font-black text-sm sm:text-lg tracking-tight truncate uppercase">{item.name}</h3>
                          </div>
                          <p className="text-gray-500 text-[9px] sm:text-[10px] font-black uppercase tracking-widest">{item.category}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 sm:p-2 text-gray-700 hover:text-red-500 transition-colors shrink-0"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3 sm:mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center bg-black/40 rounded-xl sm:rounded-2xl p-0.5 sm:p-1 border border-white/5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg sm:rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-white font-black w-8 sm:w-10 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg sm:rounded-xl bg-[#FF6B35] text-white shadow-lg shadow-[#FF6B35]/20 hover:bg-[#ff7d4d] transition-all"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-[#FF6B35] font-black text-lg sm:text-xl tracking-tighter italic">₹{item.price * item.quantity}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <Link href="/menu" className="block pt-2 sm:pt-4">
                <button className="w-full py-4 sm:py-6 border-2 border-dashed border-white/5 hover:border-[#FF6B35]/30 rounded-[1.5rem] sm:rounded-[2.5rem] text-gray-500 font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[10px] hover:text-[#FF6B35] transition-all">
                  + Add more flavor to your order
                </button>
              </Link>
            </div>

            {/* ── BILL SUMMARY ── */}
            <aside className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/[0.03] border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 sticky top-28 sm:top-32 space-y-6 sm:space-y-8 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400">
                      <Receipt size={20} />
                   </div>
                   <h2 className="text-lg sm:text-xl font-black uppercase tracking-tighter italic">Bill Summary</h2>
                </div>

                <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                      <span className="text-gray-500 truncate pr-4">{item.name} <span className="text-[#FF6B35]">x{item.quantity}</span></span>
                      <span className="text-white shrink-0">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 sm:pt-8 border-t border-white/10 space-y-3 sm:space-y-4">
                  <div className="flex justify-between text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500">
                    <span>Subtotal</span>
                    <span className="text-white">₹{total}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500">
                    <span>GST (5%)</span>
                    <span className="text-white">₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#4CAF50]">
                    <span>Service Charge</span>
                    <span>FREE</span>
                  </div>
                </div>

                <div className="pt-6 sm:pt-8 border-t border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-black uppercase tracking-widest text-xs sm:text-sm">Grand Total</span>
                    <span className="text-[#FF6B35] font-black text-3xl sm:text-4xl tracking-tighter italic">₹{grandTotal}</span>
                  </div>
                </div>

                {/* Demo Badge */}
                <div className="flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#FFC857]/5 border border-[#FFC857]/10">
                  <Tag size={14} className="text-[#FFC857] shrink-0" />
                  <p className="text-[#FFC857] text-[9px] sm:text-[10px] font-black uppercase tracking-widest leading-none">
                    Demo Mode — No payment required
                  </p>
                </div>

                <Link href="/checkout" className="block">
                  <button className="w-full group h-16 sm:h-20 rounded-[1.5rem] sm:rounded-[2rem] bg-white text-black hover:bg-[#FF6B35] hover:text-white transition-all duration-500 font-black uppercase tracking-widest text-xs sm:text-sm flex items-center justify-center gap-3 shadow-2xl">
                    Proceed to Checkout
                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}