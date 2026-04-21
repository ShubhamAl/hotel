"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, ShoppingCart, Zap, Star } from "lucide-react";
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

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="group relative flex flex-col rounded-[2rem] overflow-hidden cursor-pointer h-full border border-white/5 bg-[#0D0D0D]"
      style={{ minHeight: "440px" }}
    >
      {/* ── Background Image Section ── */}
      <div className="absolute inset-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
        <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/0" />
      </div>

      {/* ── Top Badges ── */}
      <div className="relative z-10 flex items-start justify-between p-5">
        <div className="flex flex-col gap-2">
           {/* Veg indicator */}
           <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center bg-black/20 backdrop-blur-md ${
              item.veg ? "border-[#4CAF50]" : "border-[#F44336]"
            }`}>
              <span className={`block w-2.5 h-2.5 rounded-full ${item.veg ? "bg-[#4CAF50]" : "bg-[#F44336]"}`} />
            </div>
        </div>

        {/* Price Badge - Matching reference */}
        <div className="bg-black/60 backdrop-blur-xl border border-white/10 text-white font-black text-sm px-4 py-1.5 rounded-full shadow-2xl">
          ₹{item.price}
        </div>
      </div>

      {/* ── Content Area (Pushed to bottom) ── */}
      <div className="mt-auto relative z-10 p-6 space-y-4">
        
        {/* Title & Description */}
        <div className="space-y-2">
          <h3 className="text-white font-black text-2xl tracking-tight leading-none drop-shadow-lg">
            {item.name}
          </h3>
          <p className="text-white/60 text-xs font-medium leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-2">
          {item.popular && (
            <span className="bg-[#FF6B35]/20 border border-[#FF6B35]/40 text-[#FF6B35] text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
               Best Seller
            </span>
          )}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded-full">
            <Star size={10} className="text-[#FFC857] fill-[#FFC857]" />
            <span className="text-white text-[10px] font-bold">{item.rating}</span>
          </div>
        </div>

        {/* CTA Button - Matches reference 1:1 */}
        <button
          onClick={handleAdd}
          className={`relative w-full py-4 rounded-[1.2rem] font-black text-xs uppercase tracking-widest transition-all duration-300 active:scale-[0.96] flex items-center justify-center gap-2 shadow-2xl ${
            added
              ? "bg-[#4CAF50] text-white"
              : inCart
              ? "bg-white text-black ring-4 ring-[#FF6B35]/20"
              : "bg-white text-black hover:bg-[#FF6B35] hover:text-white"
          }`}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.div
                key="added"
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Check size={16} strokeWidth={4} />
                Added!
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <ShoppingCart size={16} strokeWidth={2.5} />
                {inCart ? `Add More (${inCart.quantity})` : "Add to cart"}
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Subtle Bottom Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#FF6B35]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}