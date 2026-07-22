/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ item, onClose, onPrev, onNext }: LightboxProps) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        id="gallery-lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          id="lightbox-close-btn"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
          title="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Prev Arrow */}
        <button
          id="lightbox-prev-btn"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10 hover:scale-105"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Arrow */}
        <button
          id="lightbox-next-btn"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10 hover:scale-105"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Lightbox Modal Card */}
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-5xl w-full max-h-[85vh] overflow-hidden bg-[#150D09] rounded-2xl flex flex-col md:flex-row shadow-2xl border border-white/10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image Pane */}
          <div className="flex-grow bg-black flex items-center justify-center h-[50vh] md:h-auto">
            <img
              src={item.image}
              alt={item.title}
              className="max-w-full max-h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Details Pane */}
          <div className="w-full md:w-80 p-6 flex flex-col justify-between bg-coffee-dark text-white border-t md:border-t-0 md:border-l border-white/10">
            <div>
              <span className="inline-block px-2.5 py-1 text-[10px] uppercase font-mono font-bold tracking-widest bg-accent-gold text-coffee-dark rounded-full mb-4">
                {item.category}
              </span>
              <h3 className="text-xl font-serif font-bold text-amber-100 mb-3">
                {item.title}
              </h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-400">
              <span>Brew & Blend Gallery</span>
              <span>HD Photography</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
