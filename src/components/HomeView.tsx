/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Coffee, ShieldCheck, Heart, Sparkles, MapPin, Wifi, Zap } from 'lucide-react';
import HeroSlider from './HeroSlider';
import StatsCounter from './StatsCounter';
import TestimonialsCarousel from './TestimonialsCarousel';
import FAQ from './FAQ';
import MenuCard from './MenuCard';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface HomeViewProps {
  onNavigateToMenu: () => void;
  onNavigateToReservation: () => void;
  favorites: MenuItem[];
  onToggleFavorite: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export default function HomeView({
  onNavigateToMenu,
  onNavigateToReservation,
  favorites,
  onToggleFavorite,
  onAddToCart,
}: HomeViewProps) {
  // Select top 3 rated items as featured
  const featuredItems = MENU_ITEMS.filter((item) => item.tag === 'Best Seller' || item.tag === 'Chef Special').slice(0, 3);

  return (
    <div className="space-y-24 pb-16">
      {/* Hero Carousel Banner */}
      <HeroSlider
        onNavigateToMenu={onNavigateToMenu}
        onNavigateToReservation={onNavigateToReservation}
      />

      {/* Welcome & Story Teaser */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Our Little Story
            </span>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-amber-950 dark:text-amber-100 leading-tight">
              We Brew Coffee with Deep Passion, Integrity, and Innovation
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-light">
              Since 2018, Brew & Blend has been bringing carefully prepared specialty coffees to our beloved neighborhood. We believe coffee is more than just a quick daily caffeine shot—it is an intricate sensory journey, a craft worth perfecting, and a wonderful catalyst for conversation.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-light">
              Every single coffee bean that enters our doors is ethically sourced from fair-trade certified cooperatives, slow-roasted with utmost precision, and extracted using custom high-end espresso machinery.
            </p>

            <button
              id="welcome-about-btn"
              onClick={() => onNavigateToMenu()}
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300 hover:text-amber-700 transition-colors uppercase font-mono tracking-wider"
            >
              Discover Our Menu <Sparkles className="w-4 h-4 text-accent-gold" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Visual Glassmorphism Card Frame */}
            <div className="absolute inset-4 border border-amber-500/20 rounded-3xl -z-10 transform translate-x-4 translate-y-4" />
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800"
              alt="Pouring Fresh Latte Art"
              className="rounded-3xl shadow-xl w-full h-[350px] object-cover border border-amber-900/10 dark:border-white/5"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Highly Recommended
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-950 dark:text-amber-100">
            Our Weekly Featured Delicacies
          </h2>
          <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              isFavorite={favorites.some((fav) => fav.id === item.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us & Special Features */}
      <section className="py-20 bg-amber-900/5 dark:bg-black/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              The Brew & Blend Vibe
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-950 dark:text-amber-100">
              Why Coffee Lovers Choose Us
            </h2>
            <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: '100% Sourced Organically',
                desc: 'Every single bean is organic, chemical-free, and sourced directly from sustainable family cooperatives.',
              },
              {
                icon: Zap,
                title: 'Locally Roasted Weekly',
                desc: 'We roast our coffee beans locally in small batches twice a week to lock in rich, seasonal aroma profiles.',
              },
              {
                icon: Wifi,
                title: 'Fiber-Optic Gigabit Wi-Fi',
                desc: 'Equipped with dedicated desk plugins, high-speed connection, and comfortable chairs for remote work.',
              },
            ].map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="p-8 rounded-2xl border border-amber-900/5 dark:border-white/5 bg-white/40 dark:bg-coffee-dark/20 text-center space-y-4"
                >
                  <div className="p-3.5 bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 rounded-full inline-block">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-amber-950 dark:text-amber-100">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Counters Statistics Section */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <StatsCounter />
      </section>

      {/* Customer Testimonials Slider */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Honest Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-950 dark:text-amber-100">
            What Our Regulars Say About Us
          </h2>
          <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
        </div>

        <TestimonialsCarousel />
      </section>

      {/* FAQ Accordion Section */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-950 dark:text-amber-100">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
        </div>

        <FAQ />
      </section>
    </div>
  );
}
