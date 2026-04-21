"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Flame, CheckCircle2, Trophy, ChefHat, Wheat, Cake, CupSoda } from "lucide-react";
import { menuItems } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";
import Footer from "@/components/Footer";

const popularItems = menuItems.filter((item) => item.popular).slice(0, 6);

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemFade: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30 overflow-x-hidden">
      
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[85vh] sm:min-h-[95vh] flex items-center pt-24 sm:pt-32 pb-12 sm:pb-20 lg:pt-40 overflow-hidden">
        {/* Ambient Background Elements */}
        <div className="absolute top-0 right-0 w-[80%] sm:w-[60%] h-full bg-[radial-gradient(circle_at_top_right,#EA580C15,transparent_60%)] pointer-events-none" />
        <div className="absolute -bottom-48 -left-24 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-orange-600/5 blur-[100px] sm:blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            
            {/* Hero Left Content */}
            <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-7 relative z-10">
              <motion.div variants={itemFade} className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 sm:mb-10 backdrop-blur-md">
                <Trophy size={12} className="text-amber-500" />
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-amber-200/80">Premium Indian Dining</span>
              </motion.div>

              <motion.h1 variants={itemFade} className="text-[2.75rem] sm:text-6xl md:text-[90px] font-serif font-bold tracking-tight leading-[0.85] mb-6 sm:mb-10">
                ROYAL <br />
                <span className="text-orange-500 italic font-light">Spices,</span> <br />
                MODERN SOUL.
              </motion.h1>

              <motion.p variants={itemFade} className="text-gray-400 text-base sm:text-lg md:text-xl max-w-lg leading-relaxed mb-8 sm:mb-12 font-medium opacity-80">
                Journey through the flavors of the Indian subcontinent, reimagined with contemporary culinary techniques and local ingredients.
              </motion.p>

              <motion.div variants={itemFade} className="flex flex-col sm:flex-row gap-3 sm:gap-5">
                <Link href="/menu">
                  <button className="group w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-black uppercase tracking-widest text-[10px] sm:text-xs transition-all active:scale-95 flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(234,88,12,0.3)]">
                    Explore the Menu <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/menu">
                  <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-black uppercase tracking-widest text-[10px] sm:text-xs transition-all backdrop-blur-md">
                    Reserve Table
                  </button>
                </Link>
              </motion.div>

              {/* Trust Section */}
              <motion.div variants={itemFade} className="mt-10 sm:mt-16 pt-6 sm:pt-10 border-t border-white/5 flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-amber-500 fill-current" />
                  ))}
                </div>
                <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />
                <p className="text-[9px] sm:text-[10px] uppercase text-gray-500 font-black tracking-widest">
                  Rated 4.9/5 by 2,000+ Food Enthusiasts
                </p>
              </motion.div>
            </motion.div>

            {/* Hero Right Image */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }} 
              className="lg:col-span-5 relative hidden sm:block"
            >
              <div className="relative aspect-[4/5] rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] group">
                <Image
                  src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1000"
                  alt="Signature Dish"
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Floating Highlight Card */}
                <motion.div 
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-6 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 bg-black/60 backdrop-blur-xl border border-white/10 p-4 sm:p-6 rounded-2xl sm:rounded-3xl"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-500 text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1">Weekly Special</p>
                      <h4 className="text-white font-serif italic text-base sm:text-lg leading-none">Dum Pukht Biryani</h4>
                    </div>
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-orange-600 flex items-center justify-center shadow-lg">
                      <Flame size={18} className="text-white" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-16 sm:py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-20 gap-4 sm:gap-6">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-orange-500" />
                <span className="text-orange-500 font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[9px] sm:text-[10px]">The Selection</span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-serif font-bold tracking-tight">CURATED <span className="italic font-light">Cuisines.</span></h2>
            </div>
            <Link href="/menu" className="group flex items-center gap-3 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all">
              Full Menu <span className="h-8 w-8 sm:h-10 sm:w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-600 transition-all"><ArrowRight size={14} /></span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-6">
            {[
              { id: "starters", label: "Starters", icon: <Flame size={20} className="text-white" />, span: "col-span-2 lg:col-span-3", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800" },
              { id: "mains", label: "Mains", icon: <ChefHat size={20} className="text-white" />, span: "col-span-2 lg:col-span-3", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800" },
              { id: "biryani", label: "Biryani", icon: <Wheat size={20} className="text-white" />, span: "col-span-1 md:col-span-2 lg:col-span-2", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800" },
              { id: "desserts", label: "Desserts", icon: <Cake size={20} className="text-white" />, span: "col-span-1 md:col-span-2 lg:col-span-2", img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800" },
              { id: "drinks", label: "Drinks", icon: <CupSoda size={20} className="text-white" />, span: "col-span-2 md:col-span-4 lg:col-span-2", img: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?q=80&w=600" },
            ].map((cat, i) => (
              <motion.div
                key={cat.id}
                className={`${cat.span} h-[200px] sm:h-[280px] lg:h-[320px] relative rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden border border-white/5 group cursor-pointer`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/menu?category=${cat.id}`} className="relative block h-full">
                  <Image src={cat.img} alt={cat.label} fill className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60" sizes="(max-width: 768px) 50vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  
                  <div className="absolute inset-0 p-4 sm:p-8 flex flex-col justify-between z-10">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:bg-orange-600 transition-colors duration-500">
                      {cat.icon}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-3xl font-serif font-bold text-white mb-1 group-hover:translate-x-2 transition-transform duration-500 uppercase">{cat.label}</h3>
                      <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/40">View Selection</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIGNATURES ── */}
      <section className="py-16 sm:py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-24">
            <span className="text-orange-500 font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] block mb-3 sm:mb-4">Recommended</span>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-serif font-bold tracking-tight mb-4 sm:mb-6 italic">Chef&apos;s <span className="not-italic text-orange-500">Signatures</span></h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-8">
            {popularItems.slice(0, 3).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={i === 1 ? "lg:-translate-y-8" : ""}
              >
                <FoodCard item={item} index={i} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE EXPERIENCE ── */}
      <section className="py-16 sm:py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="bg-white/5 border border-white/10 rounded-[2rem] sm:rounded-[4rem] p-6 sm:p-12 lg:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-orange-600/10 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none" />
            
            <div className="grid lg:grid-cols-2 gap-10 sm:gap-20 items-center relative z-10">
              <div>
                <span className="text-orange-500 font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] block mb-4 sm:mb-6">Our Philosophy</span>
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold mb-6 sm:mb-8 leading-tight">THE ART OF <br />INDIAN <span className="italic text-orange-500">Fine Dining.</span></h2>
                
                <div className="space-y-5 sm:space-y-8">
                  {[
                    { title: "Pure Ingredients", desc: "Sourcing spices directly from private estates in India." },
                    { title: "Tandoor Heritage", desc: "Traditional clay-oven techniques passed through generations." },
                    { title: "Modern Aesthetic", desc: "A dining experience that satisfies both eye and palate." },
                  ].map((feat, i) => (
                    <div key={i} className="flex gap-3 sm:gap-4">
                      <div className="mt-0.5 sm:mt-1"><CheckCircle2 className="text-orange-500" size={18} /></div>
                      <div>
                        <h4 className="font-bold text-white uppercase tracking-wider text-xs sm:text-sm mb-1">{feat.title}</h4>
                        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-medium">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="/menu">
                  <button className="mt-8 sm:mt-12 group flex items-center gap-3 sm:gap-4 text-white font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[10px] sm:text-[11px]">
                    Read Our Story <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500"><ArrowRight size={16} /></div>
                  </button>
                </Link>
              </div>

              <div className="relative hidden md:block">
                <div className="aspect-square rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-white/10 rotate-2 shadow-2xl relative">
                  <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000" fill alt="Atmosphere" className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
                </div>
                <div className="absolute -bottom-10 -left-10 aspect-square w-48 sm:w-64 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border-8 border-[#050505] -rotate-3 shadow-2xl">
                   <Image src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=600" fill alt="Chef" className="object-cover" sizes="256px" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}