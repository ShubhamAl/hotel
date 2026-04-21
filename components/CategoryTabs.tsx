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
    <div className="flex flex-col gap-4 sm:gap-6 bg-white/[0.02] p-2 rounded-[1.5rem] sm:rounded-[2rem] border border-white/5">
      
      {/* Category Navigation */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap shrink-0 ${
                isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
              id={`category-tab-${cat.id}`}
            >
              {/* Sliding Background Pill */}
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-[#FF6B35] rounded-xl sm:rounded-2xl -z-10 shadow-lg shadow-[#FF6B35]/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              
              <span className="opacity-80">{iconMap[cat.icon] || null}</span>
              <span className="hidden sm:inline">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Veg Toggle Switch */}
      <div className="flex items-center gap-3 px-3 sm:px-4 py-1.5 sm:py-2 border-t sm:border-t-0 sm:border-l border-white/10 sm:ml-2">
        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-500">Veg Only</span>
        <button
          onClick={onVegToggle}
          className={`relative w-12 sm:w-14 h-6 sm:h-7 rounded-full transition-colors duration-300 flex items-center px-0.5 sm:px-1 ${
            vegFilter ? "bg-[#4CAF50]" : "bg-white/10"
          }`}
          id="veg-filter-toggle"
        >
          <motion.div
            animate={{ x: vegFilter ? 24 : 0 }}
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