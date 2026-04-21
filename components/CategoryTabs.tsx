"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/menuData";
import { Leaf, LayoutGrid, Flame, ChefHat, Wheat, CircleDot, Cake, CupSoda } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "grid": <LayoutGrid size={16} />,
  "flame": <Flame size={16} />,
  "chef-hat": <ChefHat size={16} />,
  "wheat": <Wheat size={16} />,
  "circle-dot": <CircleDot size={16} />,
  "cake": <Cake size={16} />,
  "cup-soda": <CupSoda size={16} />,
};

interface CategoryTabsProps {
  active: string;
  onChange: (id: string) => void;
  vegFilter: boolean;
  onVegToggle: () => void;
}

export default function CategoryTabs({ active, onChange, vegFilter, onVegToggle }: CategoryTabsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-fit mx-auto bg-white/[0.03] p-1.5 rounded-2xl sm:rounded-full border border-white/5 backdrop-blur-md">
      
      {/* Category Navigation */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar px-1 sm:px-2">
        {categories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap shrink-0 group ${
                isActive ? "text-white" : "text-gray-500 hover:text-white"
              }`}
              id={`category-tab-${cat.id}`}
            >
              {/* Sliding Background Pill */}
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-[#FF6B35] rounded-full -z-10 shadow-lg shadow-[#FF6B35]/30"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
                />
              )}
              
              <span className={`transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110 opacity-70"}`}>
                {iconMap[cat.icon] || null}
              </span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Veg Toggle Switch */}
      <div className="flex items-center gap-3 px-4 py-2 sm:py-0 border-t sm:border-t-0 sm:border-l border-white/10 w-full sm:w-auto justify-center">
        <div className="flex items-center gap-2">
          <Leaf size={14} className={vegFilter ? "text-[#4CAF50]" : "text-gray-600"} />
          <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Veg Only</span>
        </div>
        <button
          onClick={onVegToggle}
          className={`relative w-11 h-6 rounded-full transition-colors duration-300 flex items-center px-1 ${
            vegFilter ? "bg-[#4CAF50]/20 border border-[#4CAF50]/30" : "bg-white/5 border border-white/10"
          }`}
          id="veg-filter-toggle"
        >
          <motion.div
            animate={{ x: vegFilter ? 20 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className={`w-4 h-4 rounded-full shadow-sm ${vegFilter ? "bg-[#4CAF50]" : "bg-gray-600"}`}
          />
        </button>
      </div>
    </div>
  );
}