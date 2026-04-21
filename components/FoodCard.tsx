"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Plus, Check, Zap } from "lucide-react";
import { MenuItem } from "@/data/menuData";
import { useCartStore } from "@/store/useCartStore";
import { useState } from "react";

interface FoodCardProps {
  item: MenuItem;
  index?: number;
}

export default function FoodCard({ item, index = 0 }: FoodCardProps) {
  const { addItem, items } = useCartStore();
  const [added, setAdded] = useState(false);

  const inCart = items.find((i) => i.id === item.id);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative bg-[#0D0D0D] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-[#FF6B35]/30 transition-all duration-500 shadow-xl"
    >
      {/* Floating Popular Badge */}
      {item.popular && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-[#FFC857] text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
          <Zap size={10} className="fill-current" />
          Popular
        </div>
      )}

      {/* Hero Image Container */}
      <div className="relative h-56 overflow-hidden bg-[#1A1A1A]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Subtle Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-80" />
      </div>

      {/* Information Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${item.veg ? 'bg-[#4CAF50]' : 'bg-[#F44336]'} shadow-sm`} />
              <h3 className="text-white font-black uppercase tracking-tighter text-lg leading-tight group-hover:text-[#FF6B35] transition-colors">
                {item.name}
              </h3>
            </div>
            <p className="text-gray-500 text-xs font-medium line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>

        {/* Pricing & Rating Info Bar */}
        <div className="flex items-center gap-4 bg-white/[0.03] rounded-2xl p-3 border border-white/5 mb-6">
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-[#FFC857] fill-[#FFC857]" />
            <span className="text-white font-black text-sm">{item.rating}</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex-1">
            <span className="text-[#FF6B35] font-black text-xl tracking-tighter italic">₹{item.price}</span>
          </div>
        </div>

        {/* Interactive Add Button */}
        <button
          onClick={handleAdd}
          className={`relative w-full h-14 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all duration-300 overflow-hidden active:scale-[0.97] ${
            added
              ? "bg-[#4CAF50] text-white shadow-[0_0_20px_rgba(76,175,80,0.3)]"
              : inCart
              ? "bg-white/5 text-white border border-white/10 hover:bg-white/10"
              : "bg-[#FF6B35] text-white shadow-[0_0_20px_rgba(255,107,53,0.3)] hover:bg-[#ff7d4d]"
          }`}
          id={`add-to-cart-${item.id}`}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.div
                key="added"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <Check size={16} strokeWidth={3} />
                Freshly Added
              </motion.div>
            ) : inCart ? (
              <motion.div
                key="incart"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <Plus size={16} strokeWidth={3} />
                Add More ({inCart.quantity})
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <Plus size={16} strokeWidth={3} />
                Add to Cart
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Decorative Glow (Performance Friendly) */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}