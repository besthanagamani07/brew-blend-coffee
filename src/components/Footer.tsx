/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Clock, Check } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: string) => void;
  addToast: (msg: string, type: 'success' | 'info') => void;
}

export default function Footer({ onTabChange, addToast }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      addToast('Please provide a valid email address', 'info');
      return;
    }

    // Save newsletter email locally
    const existing = localStorage.getItem('coffee_newsletter');
    const emails = existing ? JSON.parse(existing) : [];
    emails.push(email);
    localStorage.setItem('coffee_newsletter', JSON.stringify(emails));

    setIsSubscribed(true);
    addToast('Thank you for subscribing to our newsletter! ☕', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-coffee-dark text-white border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-amber-700 rounded-xl">
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif font-extrabold text-xl tracking-tight text-white">
                Brew & Blend
              </span>
            </div>
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              We craft exquisite, organic, single-origin coffees brewed with master precision. Experience our cozy neighborhood sanctuary or book your desk space today.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-white/5 hover:bg-amber-700 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-white/5 hover:bg-amber-700 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-white/5 hover:bg-amber-700 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider font-mono text-accent-gold mb-5">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300 font-light">
              {[
                { id: 'home', label: 'Home Dashboard' },
                { id: 'about', label: 'Our Story' },
                { id: 'menu', label: 'Artisanal Menu' },
                { id: 'gallery', label: 'Cozy Gallery' },
                { id: 'offers', label: 'Special Promotions' },
                { id: 'reservation', label: 'Book a Table' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-link-${link.id}`}
                    onClick={() => onTabChange(link.id)}
                    className="hover:text-accent-gold transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider font-mono text-accent-gold mb-5">
              Opening Hours
            </h4>
            <ul className="space-y-3 text-xs text-gray-300 font-light">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-white">Monday - Friday</p>
                  <p className="text-gray-400">06:00 AM - 09:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-white">Saturday - Sunday</p>
                  <p className="text-gray-400">07:00 AM - 10:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider font-mono text-accent-gold mb-5">
              Newsletter
            </h4>
            <p className="text-xs text-gray-300 font-light mb-4 leading-relaxed">
              Subscribe to receive weekly coupon codes, seasonal recipe guides, and brewing tips.
            </p>

            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="newsletter-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2"
                >
                  <div className="relative">
                    <input
                      id="newsletter-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                    />
                  </div>
                  <button
                    id="newsletter-subscribe-btn"
                    type="submit"
                    className="w-full py-2.5 bg-amber-700 hover:bg-amber-600 font-bold uppercase tracking-wider text-[10px] rounded-xl transition-all cursor-pointer shadow-md"
                  >
                    Subscribe Now
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="newsletter-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-amber-950/40 border border-amber-800/20 rounded-xl flex items-center gap-2.5 text-xs text-amber-300"
                >
                  <div className="p-1 bg-emerald-500 rounded-full text-white">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Successfully Subscribed! Check your inbox.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 font-light">
          <p>© 2026 Brew & Blend Coffee Co. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <button id="footer-privacy" className="hover:text-white transition-colors">Privacy Policy</button>
            <button id="footer-terms" className="hover:text-white transition-colors">Terms of Service</button>
            <button id="footer-help" className="hover:text-white transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
