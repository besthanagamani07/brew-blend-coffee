/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  tagline: string;
}

interface HeroSliderProps {
  onNavigateToMenu: () => void;
  onNavigateToReservation: () => void;
}

export default function HeroSlider({ onNavigateToMenu, onNavigateToReservation }: HeroSliderProps) {
  const slides: Slide[] = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1920',
      tagline: 'Welcome to Brew & Blend',
      title: 'Crafting Moments, One Sip at a Time',
      subtitle: 'Escape the ordinary and immerse yourself in the rich aroma of artisanal coffees brewed with passion and perfection.',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1920',
      tagline: 'Handcrafted Perfection',
      title: 'Masterfully Roasted Sourced Coffee Beans',
      subtitle: 'Experience organic, single-origin coffee sourced ethically from small-batch farms, roasted locally for ultimate flavor.',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=1920',
      tagline: 'Your Daily Productivity Haven',
      title: 'Comfortable Ambiance & High-Speed Fiber',
      subtitle: 'Whether you are meeting friends, writing code, or losing yourself in a book, find your cozy spot in our neighborhood sanctuary.',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000); // Auto-play every 6 seconds
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-[85vh] overflow-hidden bg-[#150D09]">
      {/* Slides */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Image Background */}
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-all"
              style={{ backgroundImage: `url(${slides[currentIndex].image})` }}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-coffee-dark/95 via-coffee-dark/60 to-transparent dark:from-black/95 dark:via-black/50 dark:to-transparent" />

            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="max-w-2xl text-left text-white">
                  <motion.span
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-block px-4 py-1.5 rounded-full bg-accent-gold/20 border border-accent-gold/40 text-accent-gold text-xs font-mono font-medium tracking-widest uppercase mb-4"
                  >
                    {slides[currentIndex].tagline}
                  </motion.span>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight tracking-tight text-white mb-6"
                  >
                    {slides[currentIndex].title}
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-base md:text-lg text-gray-200 font-sans leading-relaxed mb-8 font-light"
                  >
                    {slides[currentIndex].subtitle}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                    <button
                      id="hero-order-btn"
                      onClick={onNavigateToMenu}
                      className="group flex items-center justify-center gap-2 px-8 py-3.5 bg-amber-700 hover:bg-amber-600 border border-transparent text-white font-medium rounded-full shadow-lg transition-all hover:scale-105"
                    >
                      Order Now
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button
                      id="hero-reserve-btn"
                      onClick={onNavigateToReservation}
                      className="px-8 py-3.5 bg-white/10 hover:bg-white/25 border border-white/30 hover:border-white text-white font-medium rounded-full backdrop-blur-sm transition-all hover:scale-105"
                    >
                      Book a Table
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation Controls */}
      <button
        id="hero-prev-btn"
        onClick={handlePrev}
        className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-colors z-10 hover:scale-105 hidden md:block"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        id="hero-next-btn"
        onClick={handleNext}
        className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-colors z-10 hover:scale-105 hidden md:block"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Carousel Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            id={`hero-dot-${i}`}
            onClick={() => setCurrentIndex(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              currentIndex === i ? 'w-8 bg-accent-gold' : 'w-2.5 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
