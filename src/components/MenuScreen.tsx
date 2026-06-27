import React, { useState, useMemo } from 'react';
import { MENU_ITEMS, CHEFS_RECOMMENDATIONS } from '../data';
import { MenuItem } from '../types';
import { ShoppingBag, Coffee, Utensils, Award, Sparkles, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CoffeeSteam from './CoffeeSteam';

interface MenuScreenProps {
  onAddToCart: (item: MenuItem) => void;
  cartCount: number;
  onNavigate: (view: 'menu' | 'cart' | 'tracker' | 'admin') => void;
  currentCategory: string;
  setCurrentCategory: (category: string) => void;
}

export default function MenuScreen({
  onAddToCart,
  cartCount,
  onNavigate,
  currentCategory,
  setCurrentCategory,
}: MenuScreenProps) {
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  const categories = ['All', 'Coffee', 'Indian Starters', 'Indian Mains', 'Full Meals', 'Desserts', 'Beverages'];

  const filteredItems = useMemo(() => {
    if (currentCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === currentCategory);
  }, [currentCategory]);

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setAddedItemName(item.name);
    setTimeout(() => {
      setAddedItemName(null);
    }, 1800);
  };

  const scrollToSelector = () => {
    const element = document.getElementById('category-bar');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fade-in pb-32" id="menu-view">
      {/* Toast Notification */}
      <AnimatePresence>
        {addedItemName && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-full bg-stone-900 border border-amber-400/50 text-amber-200 font-medium text-sm flex items-center gap-2 shadow-2xl"
            id="toast-added"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>Added {addedItemName} to your gourmet order!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Hero Landing Experience */}
      <section className="relative min-h-[580px] flex items-center justify-center overflow-hidden border-b border-stone-800/60 pb-12 bg-gradient-to-b from-[#140e0c] to-[#0d0908]">
        {/* Fluid Coffee Steam Shader Background */}
        <CoffeeSteam />
        
        {/* Luxury Vignette and mesh-like radial gold glow overlays */}
        <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,rgba(18,13,10,0.95)_100%)] pointer-events-none" />
        
        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6 w-16 h-16 rounded-full bg-amber-500/5 flex items-center justify-center border border-amber-500/20 text-amber-400"
          >
            <Coffee className="w-8 h-8 text-amber-200" />
          </motion.div>
          
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-amber-400/70 font-semibold mb-3">Modern Luxury Indian Cafe</span>
          
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl text-amber-100 font-bold tracking-tight mb-2"
          >
            Cafe Da Casa
          </motion.h2>
          
          <motion.h3
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display italic text-amber-300 text-lg sm:text-xl md:text-2xl mb-6 font-medium tracking-wide"
          >
            Scan. Order. Enjoy your favourite food.
          </motion.h3>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-sans text-stone-300 text-sm sm:text-base mb-8 max-w-md leading-relaxed"
          >
            A fusion of warm Indian hospitality and a high-end, minimal digital experience. Crafted flavors of tandoor starters, gourmet curries, and fine estate coffees.
          </motion.p>
          
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={scrollToSelector}
            className="bg-amber-400 text-stone-950 font-sans font-semibold px-8 py-4 rounded-full gold-glow hover:bg-amber-300 transition duration-300 flex items-center gap-2.5 text-xs uppercase tracking-widest cursor-pointer"
          >
            <span>Explore Menu</span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </motion.button>
        </div>
      </section>

      {/* Featured Recommendations Carousel */}
      <section className="py-20 bg-stone-950/20">
        <div className="px-6 md:px-12 mb-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="text-xs uppercase tracking-widest text-amber-400/80 font-bold font-sans">Chef's Gourmet Craft</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl text-amber-100 font-semibold leading-tight">Signature Selections</h3>
        </div>
        
        {/* Horizontal Slider */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide px-6 md:px-12 pb-6 max-w-7xl mx-auto custom-scrollbar">
          {CHEFS_RECOMMENDATIONS.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[285px] sm:min-w-[370px] md:min-w-[430px] flex-shrink-0 group cursor-pointer"
            >
              <div className="relative h-[340px] sm:h-[420px] rounded-2xl overflow-hidden border border-stone-850 shadow-2xl">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.9]"
                  src={dish.image}
                  alt={dish.name}
                  referrerPolicy="no-referrer"
                />
                
                {/* Dark Vignette Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/25 to-transparent flex flex-col justify-end p-6 sm:p-8">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Royal Special</span>
                  </div>
                  <h4 className="text-amber-100 font-display text-2xl sm:text-3xl mb-2">{dish.name}</h4>
                  <p className="text-stone-300 text-xs sm:text-sm font-sans mb-5 leading-normal line-clamp-2">{dish.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-amber-300 font-display font-semibold text-xl sm:text-2xl">₹{dish.price}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAdd(dish);
                      }}
                      className="px-5 py-2.5 rounded-full bg-amber-400 text-stone-950 hover:bg-amber-300 transition duration-300 font-sans text-[10px] uppercase tracking-widest font-bold"
                    >
                      + ADD TO CART
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sticky Category Selector Bar with elegant design */}
      <div id="category-bar" className="sticky top-16 z-40 bg-stone-950/90 backdrop-blur-xl border-y border-stone-900 shadow-md">
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide py-3.5 px-6 max-w-7xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCurrentCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer ${
                currentCategory === cat
                  ? 'bg-amber-400 text-stone-950 font-bold gold-glow scale-102'
                  : 'text-stone-300 hover:bg-stone-900 hover:text-white border border-transparent hover:border-stone-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Cards Grid */}
      <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="flex justify-between items-baseline mb-10 border-b border-stone-900 pb-4">
          <h4 className="font-display text-2xl sm:text-3xl text-amber-200">{currentCategory} Menu</h4>
          <span className="text-xs text-stone-400 tracking-widest uppercase font-mono font-medium">{filteredItems.length} delicacies</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card hover:border-amber-400/25 transition-all duration-300 rounded-2xl overflow-hidden group flex flex-col justify-between"
              >
                <div className="relative h-60 w-full overflow-hidden bg-stone-950 flex-shrink-0">
                  <img
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 brightness-95"
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-stone-950/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-stone-800 text-amber-300 text-sm font-semibold tracking-wide">
                    ₹{item.price}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div className="mb-6">
                    <h5 className="font-display font-semibold text-lg text-amber-100 mb-2 group-hover:text-amber-300 transition">
                      {item.name}
                    </h5>
                    <p className="font-sans text-xs text-stone-400 leading-relaxed max-sm:text-stone-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-stone-900/50">
                    <span className="text-[9px] text-amber-400/50 uppercase tracking-widest font-sans font-bold">
                      {item.category}
                    </span>
                    <button
                      onClick={() => handleAdd(item)}
                      className="w-10 h-10 rounded-full bg-amber-400/90 text-stone-950 flex items-center justify-center hover:scale-110 active:scale-95 hover:bg-amber-300 shadow-lg hover:shadow-amber-400/10 transition-all cursor-pointer"
                    >
                      <Plus className="w-5 h-5 font-bold" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
