"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/menuData";
import { Leaf } from "lucide-react";

interface CategoryTabsProps {
  active: string;
  onChange: (id: string) => void;
  vegFilter: boolean;
  onVegToggle: () => void;
}

export default function CategoryTabs({ active, onChange, vegFilter, onVegToggle }: CategoryTabsProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between bg-white/[0.02] p-2 rounded-[2rem] border border-white/5">
      
      {/* Category Navigation */}
      <div className="flex gap-1 flex-wrap">
        {categories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
              id={`category-tab-${cat.id}`}
            >
              {/* Sliding Background Pill */}
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-[#FF6B35] rounded-2xl -z-10 shadow-lg shadow-[#FF6B35]/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              
              <span className="text-lg">{cat.icon}</span>
              <span className="hidden md:inline">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Veg Toggle Switch */}
      <div className="flex items-center gap-3 px-4 py-2 border-l border-white/10 ml-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Vegetarian</span>
        <button
          onClick={onVegToggle}
          className={`relative w-14 h-7 rounded-full transition-colors duration-300 flex items-center px-1 ${
            vegFilter ? "bg-[#4CAF50]" : "bg-white/10"
          }`}
          id="veg-filter-toggle"
        >
          <motion.div
            animate={{ x: vegFilter ? 28 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md"
          >
            <Leaf size={10} className={vegFilter ? "text-[#4CAF50]" : "text-gray-300"} />
          </motion.div>
        </button>
      </div>
    </div>
  );
}