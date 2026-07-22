/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, Phone, Sparkles, UserPlus } from 'lucide-react';

interface RegisterViewProps {
  onRegisterSuccess: (email: string) => void;
  onNavigateToLogin: () => void;
  addToast: (msg: string, type: 'success' | 'info') => void;
}

export default function RegisterView({ onRegisterSuccess, onNavigateToLogin, addToast }: RegisterViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Please provide your full name';

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your phone number';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please provide a valid phone number';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Please create a password';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Save member profile locally
      const existing = localStorage.getItem('coffee_registered_users');
      const users = existing ? JSON.parse(existing) : [];
      users.push({ ...formData, registeredAt: Date.now() });
      localStorage.setItem('coffee_registered_users', JSON.stringify(users));

      // Auto login
      localStorage.setItem('coffee_logged_in_user', formData.email);
      onRegisterSuccess(formData.email);
      addToast('Welcome to the Brew & Blend Coffee Guild! 🎉', 'success');
    }
  };

  return (
    <div className="container mx-auto px-6 py-12 pb-24 max-w-md">
      <div className="rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 p-8 shadow-2xl relative overflow-hidden">
        {/* Background Accent Decor */}
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-amber-700/5 dark:bg-amber-400/5 rounded-full" />

        {/* Title */}
        <div className="text-center space-y-2 mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-accent-gold" />
            Join the Guild
          </span>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-amber-950 dark:text-amber-100">
            Create Account
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-light max-w-xs mx-auto">
            Get instant access to rewards, discount codes, and table booking calendars.
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-4">
          {/* Full Name */}
          <div>
            <label htmlFor="reg-name" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <User className="w-4 h-4" />
              </span>
              <input
                id="reg-name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full pl-11 pr-4 py-2.5 bg-white/50 dark:bg-black/10 border ${
                  errors.name ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
              />
            </div>
            {errors.name && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.name}</span>}
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="reg-email" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                id="reg-email"
                name="email"
                type="email"
                placeholder="johndoe@example.com"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full pl-11 pr-4 py-2.5 bg-white/50 dark:bg-black/10 border ${
                  errors.email ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
              />
            </div>
            {errors.email && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.email}</span>}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="reg-phone" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Phone Number
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <Phone className="w-4 h-4" />
              </span>
              <input
                id="reg-phone"
                name="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full pl-11 pr-4 py-2.5 bg-white/50 dark:bg-black/10 border ${
                  errors.phone ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
              />
            </div>
            {errors.phone && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.phone}</span>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="reg-password" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Create Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="reg-password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full pl-11 pr-4 py-2.5 bg-white/50 dark:bg-black/10 border ${
                  errors.password ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
              />
            </div>
            {errors.password && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.password}</span>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="reg-confirmPassword" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="reg-confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className={`w-full pl-11 pr-4 py-2.5 bg-white/50 dark:bg-black/10 border ${
                  errors.confirmPassword ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
              />
            </div>
            {errors.confirmPassword && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.confirmPassword}</span>}
          </div>

          {/* Submit button */}
          <motion.button
            id="reg-submit"
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-amber-700 hover:bg-amber-600 text-white font-bold uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer mt-4"
          >
            <UserPlus className="w-4 h-4" />
            Create Account
          </motion.button>
        </form>

        {/* Login redirection */}
        <div className="text-center pt-4 border-t border-amber-900/5 dark:border-white/5 text-xs text-gray-500 dark:text-gray-400">
          <span>Already have an account? </span>
          <button
            id="register-to-login"
            onClick={onNavigateToLogin}
            className="font-bold text-amber-800 dark:text-amber-300 hover:underline cursor-pointer ml-1"
          >
            Login Here
          </button>
        </div>
      </div>
    </div>
  );
}
