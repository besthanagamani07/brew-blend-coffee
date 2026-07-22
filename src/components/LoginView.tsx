/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, LogIn, Sparkles, CheckCircle2 } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (email: string) => void;
  onNavigateToRegister: () => void;
  addToast: (msg: string, type: 'success' | 'info') => void;
}

export default function LoginView({ onLoginSuccess, onNavigateToRegister, addToast }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isForgot, setIsForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!password.trim()) {
      newErrors.password = 'Please provide your password';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate validation against localStorage or a default
      localStorage.setItem('coffee_logged_in_user', email);
      onLoginSuccess(email);
      addToast('Welcome back to Brew & Blend! ☕', 'success');
    }
  };

  const handleForgotSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim() || !/\S+@\S+\.\S+/.test(forgotEmail)) {
      addToast('Please provide a valid recovery email address', 'info');
      return;
    }
    setForgotSent(true);
    addToast('Password reset link dispatched!', 'success');
  };

  return (
    <div className="container mx-auto px-6 py-12 pb-24 max-w-md">
      <div className="rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 p-8 shadow-2xl relative overflow-hidden">
        {/* Background Coffee beans decor */}
        <div className="absolute -top-12 -right-12 w-24 h-24 bg-amber-700/5 dark:bg-amber-400/5 rounded-full" />

        <AnimatePresence mode="wait">
          {!isForgot ? (
            <motion.div
              key="login-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Login Title */}
              <div className="text-center space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400 flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-accent-gold" />
                  Guild Membership
                </span>
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-amber-950 dark:text-amber-100">
                  Welcome Back
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-light max-w-xs mx-auto">
                  Login to unlock custom offers, reservation receipts, and rewards.
                </p>
              </div>

              {/* Form elements */}
              <form onSubmit={handleLogin} className="space-y-4">
                {/* Email Input */}
                <div>
                  <label htmlFor="login-email" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                        errors.email ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                      } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
                    />
                  </div>
                  {errors.email && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.email}</span>}
                </div>

                {/* Password Input */}
                <div>
                  <label htmlFor="login-password" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                        errors.password ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                      } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
                    />
                  </div>
                  {errors.password && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.password}</span>}
                </div>

                {/* Extra Options Grid */}
                <div className="flex items-center justify-between text-xs font-mono pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-gray-500 dark:text-gray-300">
                    <input
                      id="login-remember-me"
                      type="checkbox"
                      checked={rememberMe}
                      onChange={() => setRememberMe(!rememberMe)}
                      className="rounded border-amber-900/10 dark:border-white/10 text-amber-700 focus:ring-amber-500/50"
                    />
                    <span>Remember Me</span>
                  </label>

                  <button
                    id="login-forgot-pwd"
                    type="button"
                    onClick={() => setIsForgot(true)}
                    className="text-amber-800 dark:text-amber-300 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Submit button */}
                <motion.button
                  id="login-submit"
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-amber-700 hover:bg-amber-600 text-white font-bold uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer mt-4"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </motion.button>
              </form>

              {/* Redirect link */}
              <div className="text-center pt-4 border-t border-amber-900/5 dark:border-white/5 text-xs text-gray-500 dark:text-gray-400">
                <span>Don't have an account? </span>
                <button
                  id="login-to-register"
                  onClick={onNavigateToRegister}
                  className="font-bold text-amber-800 dark:text-amber-300 hover:underline cursor-pointer ml-1"
                >
                  Create Account
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="forgot-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Forgot Title */}
              <div className="text-center space-y-2">
                <h2 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-100">
                  Recover Password
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-light max-w-xs mx-auto">
                  Type your email address and we will dispatch a simulated recovery link.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {!forgotSent ? (
                  <form onSubmit={handleForgotSubmit} className="space-y-4">
                    {/* Recovery Email Input */}
                    <div>
                      <label htmlFor="forgot-email" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Registered Email
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          id="forgot-email"
                          type="email"
                          placeholder="johndoe@example.com"
                          value={forgotEmail}
                          onChange={(e) => setForgotEmail(e.target.value)}
                          className="w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border border-amber-900/10 dark:border-white/10 rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white"
                        />
                      </div>
                    </div>

                    <motion.button
                      id="forgot-submit"
                      type="submit"
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-amber-700 hover:bg-amber-600 text-white font-bold uppercase tracking-wider rounded-xl text-xs shadow-lg transition-colors cursor-pointer"
                    >
                      Dispatch Recovery Link
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-3"
                  >
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full inline-block">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mx-auto leading-relaxed">
                      A mock password reset token has been dispatched to <strong className="text-amber-950 dark:text-white">{forgotEmail}</strong>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Back to Login button */}
              <button
                id="forgot-back-btn"
                onClick={() => {
                  setIsForgot(false);
                  setForgotSent(false);
                  setForgotEmail('');
                }}
                className="w-full text-center text-xs font-mono font-bold uppercase text-gray-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
              >
                ← Back to Login
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
