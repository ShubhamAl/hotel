"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/menuData";
import { Leaf, LayoutGrid, Flame, ChefHat, Wheat, CircleDot, Cake, CupSoda } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "grid": <LayoutGrid size={14} />,
  "flame": <Flame size={14} />,
  "chef-hat": <ChefHat size={14} />,
  "wheat": <Wheat size={14} />,
  "circle-dot": <CircleDot size={14} />,
  "cake": <Cake size={14} />,
  "cup-soda": <CupSoda size={14} />,
};

interface CategoryTabsProps {
  active: string;
  onChange: (id: string) => void;
  vegFilter: boolean;
  onVegToggle: () => void;
}

export default function CategoryTabs({ active, onChange, vegFilter, onVegToggle }: CategoryTabsProps) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-4xl mx-auto">
      <div className="flex flex-col items-center gap-3 bg-white/[0.03] p-1.5 rounded-2xl sm:rounded-full border border-white/5 backdrop-blur-md w-full">
        <div className="flex flex-row items-center justify-between w-full sm:w-auto sm:justify-start gap-1">
          
          {/* Category Navigation - Horizontal Scrollable on Mobile */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar px-1 py-1 w-full sm:w-auto">
            {categories.map((cat) => {
              const isActive = active === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onChange(cat.id)}
                  className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap shrink-0 group ${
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

          {/* Mobile Divider (Vertical) - Hidden on desktop as it handles it differently */}
          <div className="hidden sm:block w-px h-6 bg-white/10 mx-2" />

          {/* Veg Toggle (Compact version for Desktop inline) */}
          <div className="hidden sm:flex items-center gap-2 px-4">
            <Leaf size={12} className={vegFilter ? "text-[#4CAF50]" : "text-gray-600"} />
            <button
              onClick={onVegToggle}
              className={`relative w-9 h-5 rounded-full transition-colors duration-300 flex items-center px-1 ${
                vegFilter ? "bg-[#4CAF50]/20 border border-[#4CAF50]/30" : "bg-white/5 border border-white/10"
              }`}
            >
              <motion.div
                animate={{ x: vegFilter ? 16 : 0 }}
                className={`w-3 h-3 rounded-full ${vegFilter ? "bg-[#4CAF50]" : "bg-gray-600"}`}
              />
            </button>
          </div>
        </div>

        {/* Dedicated Veg Row for Mobile only */}
        <div className="flex sm:hidden items-center justify-between w-full px-4 py-2 bg-white/[0.02] rounded-xl border border-white/5">
           <div className="flex items-center gap-2">
              <Leaf size={14} className={vegFilter ? "text-[#4CAF50]" : "text-gray-600"} />
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Vegetarian Only</span>
           </div>
           <button
            onClick={onVegToggle}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 flex items-center px-1 ${
              vegFilter ? "bg-[#4CAF50]/40" : "bg-white/10"
            }`}
          >
            <motion.div
              animate={{ x: vegFilter ? 24 : 0 }}
              className={`w-4 h-4 rounded-full ${vegFilter ? "bg-[#4CAF50]" : "bg-gray-500"}`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}