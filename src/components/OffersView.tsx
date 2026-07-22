/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Tag, Clock, Gift, Copy, Check, Sparkles } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data';
import { SpecialOffer } from '../types';

interface OffersViewProps {
  addToast: (msg: string, type: 'success' | 'info') => void;
}

export default function OffersView({ addToast }: OffersViewProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Live countdown timer state (hours, minutes, seconds remaining in current day)
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      // Countdown to midnight tonight
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);

      const diffMs = midnight.getTime() - now.getTime();
      if (diffMs > 0) {
        const totalSecs = Math.floor(diffMs / 1000);
        const hours = Math.floor(totalSecs / 3600);
        const minutes = Math.floor((totalSecs % 3600) / 60);
        const seconds = totalSecs % 60;
        setTimeLeft({ hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    addToast(`Coupon code "${code}" copied to clipboard!`, 'success');
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <div className="space-y-12 py-12 pb-24">
      {/* Offers Header */}
      <section className="text-center space-y-4">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Exclusive Perks
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-amber-950 dark:text-amber-100">
          Special Offers & Rewards
        </h1>
        <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
      </section>

      {/* Real-time Urgency Countdown Banner */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#150D09] text-white p-8 md:p-12 border border-amber-500/20 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=1200')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-dark via-coffee-dark/95 to-black/80" />

          {/* Banner Text */}
          <div className="relative z-10 max-w-xl space-y-4 text-center lg:text-left">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-700 text-xs font-mono font-bold uppercase rounded-md text-amber-100 animate-pulse">
              <Clock className="w-3.5 h-3.5" />
              Flash Deal
            </span>
            <h2 className="text-2xl md:text-3.5xl font-serif font-bold text-amber-200">
              Midnight Special Grind
            </h2>
            <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
              Unlock a flat 25% discount on all hot specialty drinks today. Hurry, beans are roasted fresh, hot water is piping, and this coupon expires at midnight!
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <span className="text-xs font-mono text-gray-400">Apply Code during checkout:</span>
              <button
                id="copy-flash-code-btn"
                onClick={() => handleCopyCode('MIDNIGHT25')}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-mono font-bold text-amber-200 border border-white/20 rounded-lg cursor-pointer"
              >
                {copiedCode === 'MIDNIGHT25' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>MIDNIGHT25</span>
              </button>
            </div>
          </div>

          {/* Live Countdown Timer Clock */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Time Remaining</span>
            <div className="flex items-center gap-3">
              {[
                { label: 'Hours', val: timeLeft.hours },
                { label: 'Mins', val: timeLeft.minutes },
                { label: 'Secs', val: timeLeft.seconds },
              ].map((t) => (
                <div key={t.label} className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-2xl font-mono font-bold text-amber-400">
                    {t.val.toString().padStart(2, '0')}
                  </div>
                  <span className="text-[10px] uppercase font-mono text-gray-400 mt-1.5">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Offers Cards Grid */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPECIAL_OFFERS.map((offer) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-amber-900/10 dark:border-white/5 overflow-hidden shadow-lg glass-card flex flex-col sm:flex-row h-full"
            >
              {/* Offer Image */}
              <div className="sm:w-44 h-48 sm:h-auto overflow-hidden relative flex-shrink-0">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase font-mono tracking-wider font-bold bg-amber-700 text-white rounded-md">
                  {offer.badge}
                </span>
              </div>

              {/* Offer Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-mono text-xs font-bold uppercase">
                    <Gift className="w-4 h-4" />
                    <span>{offer.tagline}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-100">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                    {offer.description}
                  </p>
                </div>

                {/* Offer Action Code footer */}
                <div className="flex items-center justify-between border-t border-amber-900/5 dark:border-white/5 pt-4 mt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase font-mono tracking-wider">Benefit</span>
                    <span className="text-base font-bold text-amber-900 dark:text-amber-300 font-display">
                      {offer.discount}
                    </span>
                  </div>

                  <button
                    id={`copy-offer-code-${offer.id}`}
                    onClick={() => handleCopyCode(offer.code)}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-900/10 hover:bg-amber-900/20 dark:bg-white/5 dark:hover:bg-white/10 border border-transparent rounded-xl text-xs font-mono font-bold text-amber-900 dark:text-amber-200 transition-colors"
                  >
                    {copiedCode === offer.code ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{offer.code}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
