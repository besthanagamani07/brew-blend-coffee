/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Coffee, ShoppingCart, Heart, Sun, Moon, LogIn, UserPlus } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  cartCount: number;
  favoritesCount: number;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  userEmail: string | null;
  onLogout: () => void;
}

export default function Navbar({
  currentTab,
  onTabChange,
  cartCount,
  favoritesCount,
  isDarkMode,
  onToggleTheme,
  userEmail,
  onLogout,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'offers', label: 'Offers' },
    { id: 'reservation', label: 'Reservation' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    onTabChange(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="app-navbar"
      className="fixed top-0 inset-x-0 z-40 transition-all duration-300 glass-nav shadow-lg py-3.5"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="nav-logo"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="p-2 bg-coffee-primary dark:bg-amber-600 rounded-xl text-white shadow-md transition-transform group-hover:rotate-12">
            <Coffee className="w-5 h-5" />
          </div>
          <span className="font-serif font-extrabold text-xl tracking-tight transition-colors text-amber-950 dark:text-amber-100">
            Brew & Blend
          </span>
        </button>
 
        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              id={`nav-link-${link.id}`}
              onClick={() => handleLinkClick(link.id)}
              className={`text-sm font-medium tracking-wide transition-colors relative cursor-pointer py-1.5 ${
                currentTab === link.id
                  ? 'text-coffee-primary dark:text-amber-400 font-bold font-display'
                  : 'text-gray-600 hover:text-coffee-primary dark:text-gray-300 dark:hover:text-amber-400'
              }`}
            >
              {link.label}
              {currentTab === link.id && (
                <motion.span
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-coffee-primary dark:bg-amber-400 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
 
        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            id="nav-theme-toggle"
            onClick={onToggleTheme}
            className="p-2 rounded-full cursor-pointer transition-colors hover:bg-amber-100 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-300"
            title="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 animate-spin-slow" /> : <Moon className="w-4 h-4" />}
          </button>
 
          {/* Favorites Wishlist Toggle */}
          <button
            id="nav-fav-toggle"
            onClick={() => handleLinkClick('menu')} // In a perfect design, maybe filters favorite category on Menu or highlights it
            className="relative p-2 rounded-full cursor-pointer transition-colors hover:bg-amber-100 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-300"
            title="Wishlist Favorites"
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white shadow-sm">
                {favoritesCount}
              </span>
            )}
          </button>
 
          {/* Cart Toggle */}
          <button
            id="nav-cart-toggle"
            onClick={() => handleLinkClick('cart')}
            className={`relative p-2 rounded-full cursor-pointer transition-colors hover:bg-amber-100 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-300 ${currentTab === 'cart' ? 'bg-amber-700/10 text-amber-700 dark:text-amber-400' : ''}`}
            title="Shopping Cart"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-700 dark:bg-amber-500 text-[9px] font-bold text-white shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
 
          {/* Vertical Divider */}
          <div className="h-4 w-px bg-amber-900/10 dark:bg-white/10" />
 
          {/* User Auth controls */}
          {userEmail ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-medium text-gray-500 dark:text-gray-300">
                {userEmail.split('@')[0]}
              </span>
              <button
                id="nav-logout-btn"
                onClick={onLogout}
                className="px-4 py-1.5 bg-amber-900/10 hover:bg-amber-900/20 dark:bg-white/5 dark:hover:bg-white/10 text-xs font-bold rounded-full transition-colors cursor-pointer text-amber-900 dark:text-amber-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                id="nav-login-btn"
                onClick={() => handleLinkClick('login')}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full cursor-pointer transition-all hover:scale-105 hover:bg-amber-100 text-amber-950 dark:hover:bg-amber-950/40 dark:text-amber-200"
              >
                <LogIn className="w-3.5 h-3.5" />
                Login
              </button>
              <button
                id="nav-register-btn"
                onClick={() => handleLinkClick('register')}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-4 py-1.5 bg-coffee-primary hover:bg-[#5c3f2b] text-white rounded-full cursor-pointer shadow-lg shadow-coffee-primary/20 transition-all hover:scale-105"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Sign Up
              </button>
            </div>
          )}
        </div>
 
        {/* Mobile controls toggle (Theme, Cart, Menu) */}
        <div className="flex items-center gap-3 lg:hidden">
          {/* Mobile Theme Toggle */}
          <button
            id="nav-theme-toggle-mobile"
            onClick={onToggleTheme}
            className="p-2 rounded-full cursor-pointer text-amber-900 dark:text-amber-300"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
 
          {/* Mobile Cart Toggle */}
          <button
            id="nav-cart-toggle-mobile"
            onClick={() => handleLinkClick('cart')}
            className="relative p-2 rounded-full cursor-pointer text-amber-900 dark:text-amber-300"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-700 dark:bg-amber-500 text-[8px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
 
          {/* Hamburger Menu button */}
          <button
            id="nav-hamburger"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full cursor-pointer text-amber-900 dark:text-amber-300"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-nav border-b border-amber-900/10 dark:border-white/5 shadow-2xl overflow-hidden mt-3"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4 text-text-charcoal dark:text-white">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`nav-link-mobile-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left text-base font-medium py-2 border-b border-amber-900/5 dark:border-white/5 cursor-pointer ${
                    currentTab === link.id
                      ? 'text-amber-700 dark:text-amber-400 font-bold'
                      : 'hover:text-amber-700 dark:hover:text-amber-400'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              {/* Mobile Auth and cart buttons */}
              <div className="flex flex-col gap-3 pt-4 border-t border-amber-900/5 dark:border-white/5">
                <button
                  id="nav-fav-mobile"
                  onClick={() => handleLinkClick('menu')}
                  className="flex items-center gap-2 text-sm font-medium hover:text-amber-700 py-1"
                >
                  <Heart className={`w-4 h-4 text-rose-500 ${favoritesCount > 0 ? 'fill-rose-500' : ''}`} />
                  Wishlist Favorites ({favoritesCount})
                </button>

                {userEmail ? (
                  <div className="flex items-center justify-between py-2 border-t border-amber-900/5 dark:border-white/5 mt-2">
                    <span className="text-xs font-mono font-bold text-amber-950 dark:text-amber-300">
                      Logged in as {userEmail}
                    </span>
                    <button
                      id="nav-logout-btn-mobile"
                      onClick={() => {
                        onLogout();
                        setIsOpen(false);
                      }}
                      className="px-4 py-1.5 bg-amber-950/10 dark:bg-white/10 text-xs font-bold text-amber-900 dark:text-white rounded-full"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <button
                      id="nav-login-btn-mobile"
                      onClick={() => handleLinkClick('login')}
                      className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider py-2.5 rounded-full border border-amber-900/20 dark:border-white/20 hover:bg-amber-100 dark:hover:bg-amber-950/20"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      Login
                    </button>
                    <button
                      id="nav-register-btn-mobile"
                      onClick={() => handleLinkClick('register')}
                      className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider py-2.5 bg-amber-700 hover:bg-amber-600 text-white rounded-full shadow"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      Sign Up
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
