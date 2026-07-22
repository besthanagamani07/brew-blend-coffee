/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto px-6 py-10 rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 shadow-xl bg-white/45 dark:bg-coffee-dark/20">
      <Quote className="absolute top-6 left-6 w-12 h-12 text-amber-700/10 dark:text-amber-400/10 fill-current" />

      {/* Slide Container */}
      <div className="relative min-h-[220px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="flex flex-col items-center text-center"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-4 text-amber-500">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            {/* Quote Comment */}
            <p className="text-base md:text-lg lg:text-xl font-serif italic text-amber-950 dark:text-amber-100 max-w-2xl leading-relaxed mb-6">
              "{current.comment}"
            </p>

            {/* Profile */}
            <div className="flex items-center gap-3">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-amber-700 shadow-md"
                referrerPolicy="no-referrer"
              />
              <div className="text-left">
                <h4 className="text-sm font-bold text-amber-900 dark:text-amber-300">
                  {current.name}
                </h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-wider font-mono">
                  {current.role} • {current.date}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav Controls */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          id="testi-prev-btn"
          onClick={handlePrev}
          className="p-2 rounded-full hover:bg-amber-100 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-300 transition-colors border border-amber-900/10 dark:border-white/5"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              id={`testi-dot-${i}`}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === i ? 'w-6 bg-amber-700 dark:bg-amber-400' : 'w-2 bg-amber-200 dark:bg-amber-800'
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        <button
          id="testi-next-btn"
          onClick={handleNext}
          className="p-2 rounded-full hover:bg-amber-100 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-300 transition-colors border border-amber-900/10 dark:border-white/5"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
