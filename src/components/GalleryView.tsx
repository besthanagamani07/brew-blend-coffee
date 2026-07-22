/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Image, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import Lightbox from './Lightbox';
import { GalleryItem } from '../types';

export default function GalleryView() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'interior' | 'drinks' | 'desserts'>('all');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const filters = [
    { id: 'all', label: 'All Photos' },
    { id: 'interior', label: 'Café Interior' },
    { id: 'drinks', label: 'Drinks & Coffee' },
    { id: 'desserts', label: 'Desserts & Sweets' },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.category === selectedFilter;
  });

  const handleOpenLightbox = (item: GalleryItem) => {
    setActiveLightboxItem(item);
  };

  const handlePrev = () => {
    if (!activeLightboxItem) return;
    const currentIndex = filteredItems.findIndex((it) => it.id === activeLightboxItem.id);
    const prevIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    setActiveLightboxItem(filteredItems[prevIndex]);
  };

  const handleNext = () => {
    if (!activeLightboxItem) return;
    const currentIndex = filteredItems.findIndex((it) => it.id === activeLightboxItem.id);
    const nextIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1;
    setActiveLightboxItem(filteredItems[nextIndex]);
  };

  return (
    <div className="space-y-12 py-12 pb-24">
      {/* Gallery Header */}
      <section className="text-center space-y-4">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Visual Experience
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-amber-950 dark:text-amber-100">
          Our Café Gallery
        </h1>
        <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
      </section>

      {/* Gallery Category Tabs */}
      <section className="flex flex-wrap items-center justify-center gap-2.5 px-6 max-w-4xl mx-auto">
        {filters.map((filter) => (
          <button
            key={filter.id}
            id={`gallery-filter-${filter.id}`}
            onClick={() => setSelectedFilter(filter.id as any)}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
              selectedFilter === filter.id
                ? 'bg-amber-700 text-white border-transparent shadow-sm'
                : 'bg-white/40 dark:bg-coffee-dark/20 text-gray-600 dark:text-gray-300 border-amber-900/10 dark:border-white/5 hover:bg-white/60 dark:hover:bg-coffee-dark/30'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </section>

      {/* Grid Layout */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => handleOpenLightbox(item)}
                className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl border border-amber-900/10 dark:border-white/5"
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Glassmorphism hover panel */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-accent-gold font-bold mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-base font-serif font-bold text-amber-100 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-gray-300 font-light line-clamp-2 mt-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Popup view */}
      <Lightbox
        item={activeLightboxItem}
        onClose={() => setActiveLightboxItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
