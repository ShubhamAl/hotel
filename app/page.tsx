"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ChevronRight, Utensils, Sparkles, ShoppingBag, CheckCircle2, Zap } from "lucide-react";
import { menuItems } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";
import Footer from "@/components/Footer";

const popularItems = menuItems.filter((item) => item.popular).slice(0, 6);

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemFade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF6B35]/30">
      
      {/* ── HERO SECTION ── */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-[#FF6B35]/5 to-transparent pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#FF6B35]/10 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Hero Left Content */}
            <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
              <motion.div variants={itemFade} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
                <Sparkles size={14} className="text-[#FFC857]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300">Modern Indian Kitchen</span>
              </motion.div>

              <motion.h1 variants={itemFade} className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-8">
                INDIAN <br />
                <span className="text-[#FF6B35]">FLAVOURS,</span> <br />
                REDEFINED.
              </motion.h1>

              <motion.p variants={itemFade} className="text-gray-400 text-lg md:text-xl max-w-md leading-relaxed mb-10 font-medium">
                Experience a curated journey through India&apos;s finest spices and contemporary culinary techniques in a premium setting.
              </motion.p>

              <motion.div variants={itemFade} className="flex flex-col sm:flex-row gap-4">
                <Link href="/menu">
                  <button className="w-full sm:w-auto bg-[#FF6B35] hover:bg-[#ff7d4d] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-tight transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg shadow-[#FF6B35]/20">
                    Explore Menu <ArrowRight size={20} />
                  </button>
                </Link>
                <Link href="/menu">
                  <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-tight transition-all">
                    Order Now
                  </button>
                </Link>
              </motion.div>

              {/* Stats Bar */}
              <motion.div variants={itemFade} className="mt-12 pt-8 border-t border-white/5 flex gap-8">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 text-[#FFC857] font-bold text-xl">
                    <Star size={16} className="fill-current" /> 4.9
                  </div>
                  <span className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">User Rating</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 text-[#FF6B35] font-bold text-xl">
                    <Zap size={16} className="fill-current" /> 20m
                  </div>
                  <span className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Avg. Serving</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Right Image Collage */}
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative h-[500px] lg:h-[600px]">
              <div className="relative w-full h-full rounded-[4rem] overflow-hidden border-[10px] border-white/5 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1000"
                  alt="Signature Dish"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
                {/* Floating Card UI */}
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-lg italic tracking-tight">Today&apos;s Special</h4>
                      <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Smoked Saffron Paneer</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-[#FF6B35] flex items-center justify-center font-black text-xs">NEW</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-24 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-14">
            <div className="space-y-2">
              <span className="text-[#FF6B35] font-black uppercase tracking-[0.3em] text-xs">Selection</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter">WHAT ARE YOU<br />CRAVING?</h2>
            </div>
            <Link href="/menu" className="hidden sm:flex items-center gap-2 font-black uppercase text-xs tracking-widest text-gray-500 hover:text-white transition-colors">
              All Dishes <ArrowRight size={14} />
            </Link>
          </div>

          {/* Bento-style category grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 auto-rows-auto">
            {[
              { 
                id: "starters", label: "Starters", icon: "🥗", accent: "#FF6B35", count: 6, desc: "Small plates", span: "lg:col-span-2 lg:row-span-2",
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800"
              },
              { 
                id: "mains", label: "Main Course", icon: "🍛", accent: "#FFC857", count: 6, desc: "Signature curries", span: "lg:col-span-2",
                image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800"
              },
              { 
                id: "biryani", label: "Biryani", icon: "🍚", accent: "#E74C3C", count: 4, desc: "Slow-cooked rice", span: "lg:col-span-2",
                image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800"
              },
              { 
                id: "breads", label: "Breads", icon: "🫓", accent: "#9B59B6", count: 4, desc: "Tandoor fresh", span: "",
                image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600"
              },
              { 
                id: "desserts", label: "Desserts", icon: "🍮", accent: "#2ECC71", count: 4, desc: "Sweet endings", span: "",
                image: "https://images.unsplash.com/photo-1666490544733-b1e6547a42c2?q=80&w=600"
              },
              { 
                id: "drinks", label: "Drinks", icon: "🥛", accent: "#3498DB", count: 4, desc: "Chilled sips", span: "",
                image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?q=80&w=600"
              },
            ].map((cat, i) => (
              <motion.div
                key={cat.id}
                className={cat.span}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                <Link href={`/menu?category=${cat.id}`}>
                  <div
                    className="group relative rounded-[2rem] border border-white/5 bg-black overflow-hidden cursor-pointer transition-all duration-500 hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl h-full"
                    style={{ minHeight: cat.span.includes("row-span-2") ? "420px" : "200px" }}
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                      <Image 
                        src={cat.image} 
                        alt={cat.label} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                      />
                      {/* Gradient Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                           style={{ background: `radial-gradient(circle at center, ${cat.accent}20, transparent 80%)` }} />
                    </div>

                    <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                      <div className="flex items-start justify-between">
                        {/* Icon Badge */}
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-transform duration-500 group-hover:rotate-12 backdrop-blur-md border border-white/10"
                          style={{ background: `rgba(255,255,255,0.05)` }}
                        >
                          {cat.icon}
                        </div>

                        {/* Count Badge */}
                        <span
                          className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1.5 rounded-full backdrop-blur-md border border-white/10"
                          style={{ background: `${cat.accent}20`, color: cat.accent }}
                        >
                          {cat.count} items
                        </span>
                      </div>

                      <div className="pt-6">
                        <h3 className="text-white font-black uppercase tracking-tight text-xl leading-none mb-1 group-hover:text-[#FF6B35] transition-colors">
                          {cat.label}
                        </h3>
                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
                          {cat.desc}
                        </p>

                        {/* Slide-in Indicator */}
                        <div className="mt-4 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-full" 
                             style={{ background: cat.accent }} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ── POPULAR ITEMS (Editorial Spotlight) ── */}
      <section className="py-32 bg-[#0A0A0A] relative overflow-hidden">
        {/* Massive Decorative Typography (Background) */}
        <div className="absolute top-0 right-0 text-[20vw] font-black text-white/[0.02] leading-none select-none pointer-events-none tracking-tighter">
          TASTE
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-[#FF6B35]" />
                <span className="text-[#FF6B35] font-black uppercase tracking-[0.4em] text-xs">Curated Selection</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
                MOST <br /><span className="text-[#FF6B35] not-italic">LOVED</span>
              </h2>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-6">
              <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] max-w-[200px] md:text-right">
                A collection of our most celebrated heritage dishes, crafted with decades of tradition.
              </p>
              <Link href="/menu" className="group flex items-center gap-4 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl hover:bg-[#FF6B35] hover:border-[#FF6B35] transition-all duration-500">
                <span className="text-white font-black uppercase tracking-widest text-xs">Explore Gallery</span>
                <ChevronRight size={16} className="text-[#FF6B35] group-hover:text-white transition-colors" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {popularItems.slice(0, 3).map((item, i) => (
              <motion.div
                key={item.id}
                className={i === 1 ? "lg:mt-24" : ""} // Staggered effect for the center card
              >
                <FoodCard item={item} index={i} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS (Lifestyle Process) ── */}
      <section className="py-32 bg-[#050505] relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#FF6B3505,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center space-y-4 mb-20">
            <span className="text-[#FF6B35] font-black uppercase tracking-[0.4em] text-xs">Our Process</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic">FROM KITCHEN <br />TO TABLE</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Curate",
                desc: "Explore our collection of heritage flavors from every corner of India.",
                image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800"
              },
              {
                step: "02",
                title: "Select",
                desc: "Choose your favorites and customize them to your exact palate.",
                image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800"
              },
              {
                step: "03",
                title: "Savour",
                desc: "We serve it hot, fresh, and bursting with authentic spices.",
                image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[500px] rounded-[3rem] overflow-hidden border border-white/10"
              >
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute inset-x-8 bottom-8 p-8 backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] transform transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="absolute -top-6 left-8 bg-[#FF6B35] text-black font-black w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-[#FF6B35]/30">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter mb-2 mt-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link href="/menu">
              <button className="bg-white text-black px-16 py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#FF6B35] hover:text-white transition-all shadow-2xl active:scale-95">
                Begin Your Journey
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}