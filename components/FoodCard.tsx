"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Plus, Check, Zap, ShoppingCart } from "lucide-react";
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
      className="group relative flex flex-col rounded-[2rem] overflow-hidden bg-[#0D0D0D] border border-white/5 hover:border-[#FF6B35]/30 transition-all duration-500 shadow-xl h-full"
    >
      {/* ── Full-Bleed Hero Image ── */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1A1A]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* Popular Badge — top right */}
        {item.popular && (
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-[#4CAF50] text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-tight shadow-lg">
            <Zap size={10} className="fill-current" />
            Popular
          </div>
        )}

        {/* Veg/Non-Veg indicator — top left */}
        <div className="absolute top-4 left-4 z-20">
          <span className={`block w-3 h-3 rounded-full ring-2 ring-black/30 ${item.veg ? 'bg-[#4CAF50]' : 'bg-[#F44336]'} shadow-sm`} />
        </div>

        {/* Name + Description overlay on the image */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-5 pb-4">
          <h3 className="text-white font-black uppercase tracking-tight text-lg sm:text-xl leading-tight mb-1 drop-shadow-lg group-hover:text-[#FF6B35] transition-colors">
            {item.name}
          </h3>
          <p className="text-white/60 text-xs font-medium line-clamp-2 leading-relaxed drop-shadow-md">
            {item.description}
          </p>
        </div>
      </div>

      {/* ── Info + Action Area ── */}
      <div className="flex flex-col flex-1 p-5 pt-4 gap-4">

        {/* Price + Rating Row */}
        <div className="flex items-center justify-between">
          <span className="text-[#FF6B35] font-black text-2xl tracking-tighter">
            ₹{item.price}
          </span>
          <div className="flex items-center gap-1.5 bg-white/[0.05] px-3 py-1.5 rounded-full border border-white/5">
            <Star size={12} className="text-[#FFC857] fill-[#FFC857]" />
            <span className="text-white font-bold text-xs">{item.rating}</span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAdd}
          className={`relative w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all duration-300 overflow-hidden active:scale-[0.97] flex items-center justify-center gap-2 ${
            added
              ? "bg-[#4CAF50] text-white shadow-[0_0_20px_rgba(76,175,80,0.3)]"
              : inCart
              ? "bg-white/5 text-white border border-white/10 hover:bg-white/10"
              : "bg-[#FF6B35] text-white shadow-[0_8px_20px_rgba(255,107,53,0.3)] hover:bg-[#ff7d4d]"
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
                <Check size={14} strokeWidth={3} />
                Added!
              </motion.div>
            ) : inCart ? (
              <motion.div
                key="incart"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center justify-center gap-2"
              >
                <Plus size={14} strokeWidth={3} />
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
                <ShoppingCart size={14} strokeWidth={2.5} />
                Add to Cart
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Decorative Glow */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}