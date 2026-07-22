/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, Coffee, IceCream, Cookie, Slice, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import MenuCard from './MenuCard';
import { MenuItem } from '../types';

interface MenuViewProps {
  favorites: MenuItem[];
  onToggleFavorite: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuView({ favorites, onToggleFavorite, onAddToCart }: MenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Delights', icon: Sparkles },
    { id: 'hot', label: 'Hot Coffee', icon: Coffee },
    { id: 'cold', label: 'Cold Coffee', icon: Coffee },
    { id: 'milkshakes', label: 'Milkshakes', icon: IceCream },
    { id: 'desserts', label: 'Desserts', icon: Cookie },
    { id: 'snacks', label: 'Snacks & Bites', icon: Slice },
    { id: 'favorites', label: `My Wishlist (${favorites.length})`, icon: Heart },
  ];

  // Dynamic filter logic
  const filteredItems = MENU_ITEMS.filter((item) => {
    // 1. Category Filter
    if (selectedCategory === 'favorites') {
      const isFav = favorites.some((fav) => fav.id === item.id);
      if (!isFav) return false;
    } else if (selectedCategory !== 'all') {
      if (item.category !== selectedCategory) return false;
    }

    // 2. Search Query Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchTag = item.tag ? item.tag.toLowerCase().includes(q) : false;
      return matchName || matchDesc || matchTag;
    }

    return true;
  });

  return (
    <div className="space-y-12 py-12 pb-24">
      {/* Search & Category Filter Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Fresh & Handcrafted
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-amber-950 dark:text-amber-100">
            Explore Our Artisanal Menu
          </h1>
          <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto px-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
              <Search className="w-5 h-5" />
            </span>
            <input
              id="menu-search-input"
              type="text"
              placeholder="Search coffee by name (espresso, latte, chocolate...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/40 dark:bg-black/10 border border-amber-900/10 dark:border-white/10 rounded-full shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-700 transition-all text-sm text-text-charcoal dark:text-white"
            />
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 px-6 max-w-5xl mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-amber-700 text-white border-transparent shadow-md'
                    : 'bg-white/40 dark:bg-coffee-dark/20 text-gray-600 dark:text-gray-300 border-amber-900/10 dark:border-white/5 hover:bg-white/60 dark:hover:bg-coffee-dark/30'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${cat.id === 'favorites' && favorites.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Menu Cards Grid */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item) => {
                const isFav = favorites.some((fav) => fav.id === item.id);
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MenuCard
                      item={item}
                      isFavorite={isFav}
                      onToggleFavorite={onToggleFavorite}
                      onAddToCart={onAddToCart}
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20 bg-amber-500/5 rounded-3xl border border-dashed border-amber-900/15 max-w-lg mx-auto"
            >
              <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-200">
                {selectedCategory === 'favorites' ? 'Your Wishlist is Empty' : 'No Coffee Found'}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 max-w-xs mx-auto leading-relaxed">
                {selectedCategory === 'favorites'
                  ? 'Start favoriting items by clicking on the heart icon of any menu card!'
                  : `We couldn't find any coffee or snacks matching your current filters.`}
              </p>
              {selectedCategory === 'favorites' && (
                <button
                  id="empty-fav-btn"
                  onClick={() => setSelectedCategory('all')}
                  className="mt-6 px-6 py-2.5 bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold rounded-full uppercase tracking-wider"
                >
                  Browse Menu
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
