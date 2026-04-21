"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice, getTotalItems } =
    useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const total = getTotalPrice();
  const count = getTotalItems();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay - High contrast blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-[400px] flex flex-col bg-[#0A0A0A]/95 backdrop-blur-2xl border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            {/* Header - Minimal & Bold */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center text-[#FF6B35]">
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <h2 className="text-white font-black uppercase tracking-tighter text-xl">My Selection</h2>
                  <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase">{count} Items selected</p>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-[#FF6B35] transition-all duration-300"
                id="close-cart-btn"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6"
                  >
                    <div className="relative">
                       <div className="absolute inset-0 bg-[#FF6B35]/20 blur-2xl rounded-full" />
                       <div className="relative w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
                         <ShoppingBag size={40} className="text-gray-700" />
                       </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-white font-black uppercase tracking-tight text-lg">Your cart is empty</p>
                      <p className="text-gray-500 text-sm max-w-[200px] mx-auto font-medium">Add some heritage flavors to get started.</p>
                    </div>
                    <button
                      onClick={closeCart}
                      className="px-8 py-3 bg-white text-black rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-[#FF6B35] hover:text-white transition-all"
                    >
                      Browse Menu
                    </button>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                      className="group relative flex gap-4 bg-white/[0.03] border border-white/5 rounded-[2rem] p-4 hover:bg-white/[0.06] transition-colors"
                    >
                      {/* Item Image */}
                      <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white/10">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          sizes="80px"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                        <div className="flex justify-between items-start gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                               <span className={`w-2 h-2 rounded-full ${item.veg ? "bg-[#4CAF50]" : "bg-[#F44336]"}`} />
                               <p className="text-white text-sm font-bold truncate tracking-tight">{item.name}</p>
                            </div>
                            <p className="text-[#FF6B35] text-lg font-black tracking-tighter">₹{item.price * item.quantity}</p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        {/* Qty Controls */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center bg-black/40 rounded-xl p-1 border border-white/5">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all active:scale-90"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-white text-sm font-black w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-lg bg-[#FF6B35] text-white hover:bg-[#ff7d4d] transition-all active:scale-90 shadow-lg shadow-[#FF6B35]/20"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer Area */}
            {items.length > 0 && (
              <div className="p-8 border-t border-white/5 space-y-6 bg-black/40">
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-xs font-black uppercase tracking-widest">Subtotal</span>
                      <span className="text-white font-black text-2xl tracking-tighter">₹{total}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-gray-600 font-bold uppercase tracking-widest">
                      <span>Service & GST</span>
                      <span className="text-[#4CAF50]">Included</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <Link href="/checkout" onClick={closeCart}>
                      <button
                        className="w-full flex items-center justify-center gap-3 bg-white text-black hover:bg-[#FF6B35] hover:text-white py-5 rounded-[1.5rem] font-black uppercase tracking-tighter text-sm transition-all shadow-xl active:scale-[0.98]"
                        id="proceed-to-checkout-btn"
                      >
                        Checkout Now
                        <ArrowRight size={18} />
                      </button>
                    </Link>
                    <Link href="/order" onClick={closeCart}>
                      <button className="w-full text-center text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] hover:text-white transition-colors py-2">
                        View Detailed Order
                      </button>
                    </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}