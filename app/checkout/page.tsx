"use client";

import { useState } from "react";
import { useCartStore } from "@/store/useCartStore";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShoppingBag, ArrowRight, User, Hash, Sparkles, Receipt, ChevronLeft } from "lucide-react";
import Footer from "@/components/Footer";

interface FormData {
  name: string;
  table: string;
  notes: string;
}

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [form, setForm] = useState<FormData>({ name: "", table: "", notes: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const total = getTotalPrice();
  const gst = Math.round(total * 0.05);
  const grandTotal = total + gst;

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.table.trim()) e.table = "Table number is required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      clearCart();
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF6B35]/30">
      
      {/* ── SUCCESS MODAL ── */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-[#0D0D0D] border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 max-w-md w-full text-center shadow-[0_0_50px_rgba(255,107,53,0.1)]"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[1.5rem] sm:rounded-[2rem] bg-[#FF6B35]/10 border border-[#FF6B35]/30 flex items-center justify-center mx-auto mb-6 sm:mb-8">
                <CheckCircle2 size={40} className="text-[#FF6B35]" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tighter uppercase mb-3 sm:mb-4 italic">Order Placed</h2>
              <p className="text-gray-400 font-medium mb-6 sm:mb-8 text-sm sm:text-base">
                Thank you, <span className="text-white">{form.name}</span>. Your order for Table <span className="text-[#FFC857]">#{form.table}</span> is being prepared by our chefs.
              </p>

              <div className="space-y-3">
                <Link href="/menu" className="block">
                  <button className="w-full py-3.5 sm:py-4 bg-white text-black rounded-xl sm:rounded-2xl font-black uppercase tracking-tighter text-sm hover:bg-[#FF6B35] hover:text-white transition-all">
                    Order More
                  </button>
                </Link>
                <Link href="/" className="block">
                  <button className="w-full py-3 sm:py-4 text-gray-500 font-bold uppercase tracking-widest text-[10px] hover:text-white transition-colors">
                    Return to Home
                  </button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div className="space-y-2">
            <Link href="/menu" className="inline-flex items-center gap-2 text-[#FF6B35] font-black uppercase tracking-widest text-[10px] mb-3 sm:mb-4 hover:gap-3 transition-all">
              <ChevronLeft size={14} /> Back to Menu
            </Link>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">Checkout</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl">
             <Sparkles size={14} className="text-[#FFC857]" />
             <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] text-gray-400">Demo Environment</span>
          </div>
        </div>

        {items.length === 0 && !success ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 sm:py-32 text-center space-y-6 sm:space-y-8 px-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/5 rounded-[2rem] sm:rounded-[2.5rem] flex items-center justify-center mx-auto border border-white/10">
              <ShoppingBag size={36} className="text-gray-700" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter italic">Your cart is empty</h2>
            <Link href="/menu">
              <button className="bg-[#FF6B35] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] sm:text-xs shadow-xl shadow-[#FF6B35]/20">
                Browse Menu
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* ── FORM SECTION ── */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 md:p-12 space-y-6 sm:space-y-8">
                <div className="flex items-center gap-3 pb-4 sm:pb-6 border-b border-white/5">
                   <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#FF6B35]/10 flex items-center justify-center text-[#FF6B35]">
                      <User size={18} />
                   </div>
                   <h2 className="text-lg sm:text-xl font-black uppercase tracking-tighter italic">Guest Details</h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1 sm:ml-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`w-full bg-white/5 border rounded-[1rem] sm:rounded-[1.5rem] px-4 sm:px-6 py-3.5 sm:py-4 text-white text-sm sm:text-base placeholder-gray-700 focus:outline-none transition-all ${
                        errors.name ? "border-red-500/50 bg-red-500/5" : "border-white/5 focus:border-[#FF6B35]/50 focus:bg-white/[0.08]"
                      }`}
                    />
                    {errors.name && <p className="text-red-400 text-[10px] font-bold ml-2">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1 sm:ml-2">Table Number</label>
                    <div className="relative">
                      <Hash size={14} className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-gray-700" />
                      <input
                        type="text"
                        placeholder="7"
                        value={form.table}
                        onChange={(e) => setForm({ ...form, table: e.target.value })}
                        className={`w-full bg-white/5 border rounded-[1rem] sm:rounded-[1.5rem] pl-10 sm:pl-14 pr-4 sm:pr-6 py-3.5 sm:py-4 text-white text-sm sm:text-base placeholder-gray-700 focus:outline-none transition-all ${
                          errors.table ? "border-red-500/50 bg-red-500/5" : "border-white/5 focus:border-[#FF6B35]/50 focus:bg-white/[0.08]"
                        }`}
                      />
                    </div>
                    {errors.table && <p className="text-red-400 text-[10px] font-bold ml-2">{errors.table}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1 sm:ml-2">Special Requests</label>
                  <textarea
                    placeholder="e.g. Extra spicy, nut allergy, celebrations..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    className="w-full bg-white/5 border border-white/5 focus:border-[#FF6B35]/50 focus:bg-white/[0.08] rounded-[1rem] sm:rounded-[1.5rem] px-4 sm:px-6 py-3.5 sm:py-4 text-white text-sm sm:text-base placeholder-gray-700 focus:outline-none transition-all resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group relative w-full h-16 sm:h-20 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-[#FF6B35] disabled:opacity-50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35] to-[#FFC857] opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center justify-center gap-3 text-black font-black uppercase tracking-widest text-sm sm:text-lg">
                  {loading ? (
                    <span className="w-5 h-5 sm:w-6 sm:h-6 border-4 border-black/20 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>Confirm Order <ArrowRight size={18} /></>
                  )}
                </div>
              </button>
            </form>

            {/* ── SUMMARY SECTION ── */}
            <aside className="lg:col-span-5">
              <div className="bg-white/[0.03] border border-white/10 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 md:p-10 sticky top-28 sm:top-32 space-y-6 sm:space-y-8">
                <div className="flex items-center gap-3">
                   <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/5 flex items-center justify-center text-gray-400">
                      <Receipt size={18} />
                   </div>
                   <h2 className="text-lg sm:text-xl font-black uppercase tracking-tighter italic">Bill Summary</h2>
                </div>

                <div className="space-y-3 sm:space-y-4 max-h-[250px] sm:max-h-[300px] overflow-y-auto pr-2 no-scrollbar">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 sm:gap-4 items-center group">
                      <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden shrink-0 border border-white/5">
                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform" sizes="64px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs sm:text-sm font-bold truncate tracking-tight">{item.name}</p>
                        <p className="text-gray-500 text-[9px] sm:text-[10px] font-black uppercase tracking-widest">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-white font-black tracking-tighter italic text-sm sm:text-base">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 sm:pt-8 border-t border-white/5 space-y-3 sm:space-y-4">
                  <div className="flex justify-between text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                    <span>Subtotal</span>
                    <span className="text-white">₹{total}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                    <span>GST (5%)</span>
                    <span className="text-white">₹{gst}</span>
                  </div>
                  <div className="flex justify-between pt-4 sm:pt-6 border-t border-white/10">
                    <span className="text-white font-black uppercase tracking-widest text-xs sm:text-sm">Grand Total</span>
                    <span className="text-[#FF6B35] font-black text-2xl sm:text-3xl tracking-tighter italic">₹{grandTotal}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}