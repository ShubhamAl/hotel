"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X, Filter, SlidersHorizontal, Sparkles } from "lucide-react";
import Image from "next/image";
import { menuItems } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";
import CategoryTabs from "@/components/CategoryTabs";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCat = activeCategory === "all" || item.category === activeCategory;
      const matchVeg = !vegOnly || item.veg;
      const matchSearch =
        !search || item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchVeg && matchSearch;
    });
  }, [activeCategory, vegOnly, search]);

  return (
    <div className="min-h-screen bg-[#050505] pb-20 selection:bg-[#FF6B35]/30">
      
      {/* ── MENU HERO ── */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200" 
          alt="Restaurant Atmosphere" 
          fill 
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-transparent" />
        
        <div className="absolute inset-0 flex items-center justify-center pt-20">
          <div className="max-w-7xl mx-auto px-4 w-full text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 mb-2"
            >
              <Sparkles size={14} className="text-[#FFC857]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white">The Spice Route Collection</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-none"
            >
              OUR <span className="text-[#FF6B35] not-italic">MENU</span>
            </motion.h1>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        
        {/* ── SEARCH BAR (Integrated) ── */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-2xl mx-auto group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] to-[#FFC857] rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
            <div className="relative bg-[#0D0D0D] border border-white/10 rounded-[2rem] flex items-center px-6 py-5 shadow-2xl">
              <Search size={22} className="text-gray-500 group-focus-within:text-[#FF6B35] transition-colors" />
              <input
                type="text"
                placeholder="Search flavors, spices, ingredients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 text-lg text-white placeholder-gray-700 ml-4"
                id="menu-search-input"
              />
              <AnimatePresence>
                {search && (
                  <motion.button 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    exit={{ scale: 0 }}
                    onClick={() => setSearch("")} 
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-gray-500 hover:text-white transition-colors"
                  >
                    <X size={18} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* ── FILTERS SECTION ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <CategoryTabs
            active={activeCategory}
            onChange={setActiveCategory}
            vegFilter={vegOnly}
            onVegToggle={() => setVegOnly(!vegOnly)}
          />
        </motion.div>

        {/* ── GRID SECTION ── */}
        <div className="mb-10 flex items-center justify-between border-b border-white/5 pb-6">
           <div className="flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-[#FF6B35]" />
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                Found <span className="text-white">{filtered.length}</span> results
              </p>
           </div>
           {search && (
             <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                Searching for: <span className="text-[#FFC857] italic">&ldquo;{search}&rdquo;</span>
             </p>
           )}
        </div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-40 gap-6 text-center"
          >
            <div className="w-24 h-24 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center text-gray-700">
              <Filter size={40} />
            </div>
            <div className="space-y-2">
              <p className="text-white font-black text-2xl tracking-tighter uppercase italic">No flavors found</p>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">Try adjusting your filters or search terms to find what you&apos;re looking for.</p>
            </div>
            <button
              onClick={() => { setSearch(""); setActiveCategory("all"); setVegOnly(false); }}
              className="mt-4 px-8 py-3 bg-[#FF6B35] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all active:scale-95"
            >
              Clear All Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((item, i) => (
              <FoodCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function MenuSkeleton() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-24 h-4 bg-white/5 animate-pulse rounded-full mb-6" />
        <div className="w-64 h-16 bg-white/5 animate-pulse rounded-3xl mb-12" />
        <div className="w-full h-16 bg-white/5 animate-pulse rounded-3xl mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-[400px] bg-white/[0.02] border border-white/5 rounded-[2.5rem] animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<MenuSkeleton />}>
      <MenuContent />
    </Suspense>
  );
}