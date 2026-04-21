"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X, Filter, SlidersHorizontal, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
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
      
      {/* ── MENU HEADER — Clean dark with ambient glow ── */}
      <section className="relative pt-28 sm:pt-36 pb-10 sm:pb-14 overflow-hidden">
        {/* Ambient gradients instead of an image */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(circle,#FF6B3512,transparent_70%)] pointer-events-none" />
        <div className="absolute -top-20 -right-40 w-[500px] h-[500px] bg-[radial-gradient(circle,#FFC85708,transparent_60%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Back link */}
          <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-[10px] font-black uppercase tracking-widest mb-8 transition-colors">
            <ArrowLeft size={14} /> Back to Home
          </Link>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3 sm:space-y-4 mb-10 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <Sparkles size={12} className="text-[#FFC857]" />
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-[#FFC857]/80">The Spice Route Collection</span>
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-bold tracking-tight text-white leading-none">
              Our <span className="text-[#FF6B35] italic font-light">Menu</span>
            </h1>
            <p className="text-gray-500 text-sm sm:text-base font-medium max-w-md">
              Discover the finest Indian cuisines, handcrafted by our master chefs using time-honored recipes and premium ingredients.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative max-w-xl group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FF6B35]/30 to-[#FFC857]/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-white/[0.04] border border-white/10 rounded-2xl flex items-center px-5 py-4 backdrop-blur-sm">
              <Search size={18} className="text-gray-600 group-focus-within:text-[#FF6B35] transition-colors shrink-0" />
              <input
                type="text"
                placeholder="Search dishes, ingredients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-sm sm:text-base text-white placeholder-gray-700 ml-3"
                id="menu-search-input"
              />
              <AnimatePresence>
                {search && (
                  <motion.button 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    exit={{ scale: 0 }}
                    onClick={() => setSearch("")} 
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-gray-500 hover:text-white transition-colors shrink-0"
                  >
                    <X size={14} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── CATEGORY FILTERS ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8 sm:mb-10"
        >
          <CategoryTabs
            active={activeCategory}
            onChange={setActiveCategory}
            vegFilter={vegOnly}
            onVegToggle={() => setVegOnly(!vegOnly)}
          />
        </motion.div>

        {/* ── RESULTS COUNT ── */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
           <div className="flex items-center gap-2">
              <SlidersHorizontal size={12} className="text-[#FF6B35]" />
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                Showing <span className="text-white">{filtered.length}</span> {filtered.length === 1 ? "dish" : "dishes"}
              </p>
           </div>
           {search && (
             <p className="text-[10px] font-black uppercase tracking-widest text-gray-600">
                Results for: <span className="text-[#FFC857] italic">&ldquo;{search}&rdquo;</span>
             </p>
           )}
        </div>

        {/* ── GRID ── */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-24 sm:py-40 gap-6 text-center px-4"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center text-gray-700">
              <Filter size={36} />
            </div>
            <div className="space-y-2">
              <p className="text-white font-black text-xl sm:text-2xl tracking-tight">No dishes found</p>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">Try adjusting your filters or search terms.</p>
            </div>
            <button
              onClick={() => { setSearch(""); setActiveCategory("all"); setVegOnly(false); }}
              className="mt-4 px-8 py-3 bg-[#FF6B35] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all active:scale-95"
            >
              Clear All Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filtered.map((item, i) => (
              <FoodCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-24">
        <Footer />
      </div>
    </div>
  );
}

function MenuSkeleton() {
  return (
    <div className="min-h-screen bg-[#050505] pt-28 sm:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-32 h-3 bg-white/5 animate-pulse rounded-full mb-8" />
        <div className="w-48 sm:w-72 h-14 sm:h-20 bg-white/5 animate-pulse rounded-2xl mb-4" />
        <div className="w-80 h-4 bg-white/5 animate-pulse rounded-full mb-12" />
        <div className="w-full max-w-xl h-14 bg-white/5 animate-pulse rounded-2xl mb-10" />
        <div className="w-full h-14 bg-white/5 animate-pulse rounded-2xl mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-[420px] bg-white/[0.02] border border-white/5 rounded-[1.8rem] animate-pulse" />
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