/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, CartItem } from './types';
import { ToastMessage, ToastType } from './components/NotificationToast';

// Page Views
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import MenuView from './components/MenuView';
import GalleryView from './components/GalleryView';
import OffersView from './components/OffersView';
import ContactView from './components/ContactView';
import CartView from './components/CartView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';

// Nav and utilities
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ScrollToTop from './components/ScrollToTop';
import AudioAmbience from './components/AudioAmbience';
import NotificationToast from './components/NotificationToast';
import TableReservation from './components/TableReservation';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Cart & Favorites Lists
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<MenuItem[]>([]);

  // Toast Alerts State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // 1. Initial State Loading from LocalStorage on mount
  useEffect(() => {
    // Theme setup
    const savedTheme = localStorage.getItem('coffee_theme');
    const preferDark = savedTheme === 'dark';
    setIsDarkMode(preferDark);
    if (preferDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // User auth setup
    const savedUser = localStorage.getItem('coffee_logged_in_user');
    if (savedUser) {
      setUserEmail(savedUser);
    }

    // Cart load
    const savedCart = localStorage.getItem('coffee_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart localstorage:', e);
      }
    }

    // Favorites load
    const savedFav = localStorage.getItem('coffee_favorites');
    if (savedFav) {
      try {
        setFavorites(JSON.parse(savedFav));
      } catch (e) {
        console.error('Failed to parse favorites localstorage:', e);
      }
    }
  }, []);

  // Sync Cart localstorage whenever cart changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('coffee_cart', JSON.stringify(cart));
    }
  }, [cart, loading]);

  // Sync Favorites localstorage whenever favorites changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('coffee_favorites', JSON.stringify(favorites));
    }
  }, [favorites, loading]);

  // 2. Custom Toast Adder Helper
  const addToast = (message: string, type: ToastType = 'info') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    // Auto dismiss toast after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleCloseToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 3. Theme Toggle Switch
  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('coffee_theme', next ? 'dark' : 'light');
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  // 4. Wishlist Toggle Action
  const toggleFavorite = (item: MenuItem) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === item.id);
      if (exists) {
        addToast(`Removed "${item.name}" from your Wishlist`, 'info');
        return prev.filter((fav) => fav.id !== item.id);
      } else {
        addToast(`Added "${item.name}" to your Wishlist ❤️`, 'favorite');
        return [...prev, item];
      }
    });
  };

  // 5. Cart Actions
  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((c) => c.menuItem.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        addToast(`Increased quantity of "${item.name}" in your Cart!`, 'cart');
        return updated;
      } else {
        addToast(`Added "${item.name}" to your Cart! 🛒`, 'cart');
        return [...prev, { menuItem: item, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.menuItem.id === itemId) {
            const nextQuantity = item.quantity + delta;
            return { ...item, quantity: nextQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => {
      const itemToRemove = prev.find((item) => item.menuItem.id === itemId);
      if (itemToRemove) {
        addToast(`Removed "${itemToRemove.menuItem.name}" from Cart`, 'info');
      }
      return prev.filter((item) => item.menuItem.id !== itemId);
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // 6. Auth Logins & Registrations
  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setCurrentTab('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('coffee_logged_in_user');
    setUserEmail(null);
    addToast('Logged out successfully. Have a beautiful day! 👋', 'info');
    setCurrentTab('home');
  };

  // 7. Dynamic View Switcher
  const renderView = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeView
            onNavigateToMenu={() => setCurrentTab('menu')}
            onNavigateToReservation={() => setCurrentTab('reservation')}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onAddToCart={handleAddToCart}
          />
        );
      case 'about':
        return <AboutView />;
      case 'menu':
        return (
          <MenuView
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onAddToCart={handleAddToCart}
          />
        );
      case 'gallery':
        return <GalleryView />;
      case 'offers':
        return <OffersView addToast={addToast} />;
      case 'reservation':
        return (
          <div className="container mx-auto px-6 md:px-12 lg:px-24 py-12 pb-24 max-w-4xl space-y-12">
            <div className="text-center space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                Cozy Seating
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-amber-950 dark:text-amber-100">
                Book a Cozy Table
              </h1>
              <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-light max-w-md mx-auto leading-relaxed pt-2">
                Secure your preferred spot at Bleecker St. or book a private desk for remote coding, complete with unlimited organic refills.
              </p>
            </div>
            <div className="rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 p-6 md:p-10 shadow-2xl">
              <TableReservation addToast={addToast} />
            </div>
          </div>
        );
      case 'contact':
        return <ContactView addToast={addToast} />;
      case 'cart':
        return (
          <CartView
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            addToast={addToast}
            onNavigateToMenu={() => setCurrentTab('menu')}
          />
        );
      case 'login':
        return (
          <LoginView
            onLoginSuccess={handleLoginSuccess}
            onNavigateToRegister={() => setCurrentTab('register')}
            addToast={addToast}
          />
        );
      case 'register':
        return (
          <RegisterView
            onRegisterSuccess={handleLoginSuccess}
            onNavigateToLogin={() => setCurrentTab('login')}
            addToast={addToast}
          />
        );
      default:
        return <HomeView
          onNavigateToMenu={() => setCurrentTab('menu')}
          onNavigateToReservation={() => setCurrentTab('reservation')}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onAddToCart={handleAddToCart}
        />;
    }
  };

  // Calculate cart badge count sum
  const cartBadgeCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-bg-cream dark:bg-[#150D09] text-text-charcoal dark:text-gray-100 selection:bg-amber-700 selection:text-white relative overflow-hidden">
      {/* Background Mesh Decors for Frosted Glass Theme */}
      <div className="pointer-events-none absolute top-[-5%] right-[-10%] w-[600px] h-[600px] bg-latte-beige opacity-25 dark:opacity-10 rounded-full blur-[120px] z-0" />
      <div className="pointer-events-none absolute bottom-[15%] left-[-10%] w-[500px] h-[500px] bg-coffee-primary opacity-20 dark:opacity-10 rounded-full blur-[100px] z-0" />
      <div className="pointer-events-none absolute top-[45%] right-[15%] w-[400px] h-[400px] bg-accent-gold opacity-15 dark:opacity-5 rounded-full blur-[90px] z-0" />

      {/* Loading Screen Overlay Preloader */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <>
          {/* Audio Ambience Relaxing Track */}
          <AudioAmbience addToast={addToast} />

          {/* Sticky Header Navigation */}
          <Navbar
            currentTab={currentTab}
            onTabChange={(tab) => {
              setCurrentTab(tab);
              // Scroll to top of view smoothly when tab changes
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            cartCount={cartBadgeCount}
            favoritesCount={favorites.length}
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
            userEmail={userEmail}
            onLogout={handleLogout}
          />

          {/* Main Display Area (Staggered fade transitions for tabs) */}
          <main className="flex-grow pt-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Footer Navigation Columns & newsletter */}
          <Footer
            onTabChange={(tab) => {
              setCurrentTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            addToast={addToast}
          />

          {/* Scroll back to Top Button */}
          <ScrollToTop />

          {/* Toast Container notifications */}
          <NotificationToast toasts={toasts} onClose={handleCloseToast} />
        </>
      )}
    </div>
  );
}
