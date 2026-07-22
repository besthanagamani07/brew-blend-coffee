/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  key?: string;
  item: MenuItem;
  isFavorite: boolean;
  onToggleFavorite: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuCard({ item, isFavorite, onToggleFavorite, onAddToCart }: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="relative flex flex-col h-full rounded-2xl overflow-hidden shadow-lg border border-amber-900/10 dark:border-white/5 glass-card bg-white/40 dark:bg-coffee-dark/40"
    >
      {/* Category Tag / Tag Badge */}
      {item.tag && (
        <span className="absolute top-4 left-4 z-10 px-2.5 py-1 text-[10px] uppercase font-mono tracking-widest font-bold bg-accent-gold text-coffee-dark rounded-full shadow-md">
          {item.tag}
        </span>
      )}

      {/* Heart Wishlist Toggle Button */}
      <button
        id={`toggle-fav-${item.id}`}
        onClick={() => onToggleFavorite(item)}
        className="absolute top-4 right-4 z-10 p-2.5 rounded-full backdrop-blur-md bg-white/70 dark:bg-black/40 border border-white/20 hover:scale-110 active:scale-95 transition-all text-gray-500 hover:text-rose-500"
        title={isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            isFavorite ? 'fill-rose-500 text-rose-500' : 'text-gray-600 dark:text-gray-300'
          }`}
        />
      </button>

      {/* Product Image Panel with Zoom effect */}
      <div className="relative h-52 w-full overflow-hidden bg-gray-200 dark:bg-amber-950/20">
        <motion.img
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        {/* Hot / Cold Indicator badge */}
        {item.isHot !== undefined && (
          <span className={`absolute bottom-3 right-3 text-[10px] px-2 py-0.5 font-bold uppercase tracking-wide rounded-md text-white shadow ${
            item.isHot ? 'bg-amber-600' : 'bg-blue-500'
          }`}>
            {item.isHot ? '🔥 Hot' : '🧊 Cold'}
          </span>
        )}
      </div>

      {/* Content Container */}
      <div className="flex flex-col flex-grow p-5">
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex items-center text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="text-xs font-mono font-bold text-gray-600 dark:text-gray-300">
            {item.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="text-lg font-serif font-bold text-amber-950 dark:text-amber-100 group-hover:text-amber-700 transition-colors line-clamp-1 mb-2">
          {item.name}
        </h3>

        <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed line-clamp-3 mb-4">
          {item.description}
        </p>

        {/* Price & Action Footer */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-amber-900/5 dark:border-white/5">
          <motion.div
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            className="flex flex-col"
          >
            <span className="text-xs text-gray-400 uppercase font-mono tracking-wider">Price</span>
            <span className="text-lg font-display font-extrabold text-amber-900 dark:text-amber-300">
              ${item.price.toFixed(2)}
            </span>
          </motion.div>

          <motion.button
            id={`add-to-cart-${item.id}`}
            onClick={() => onAddToCart(item)}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-700 hover:bg-amber-600 active:bg-amber-800 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-colors hover:shadow-lg"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
