/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, Mail, Phone, User, CheckCircle2, ChevronRight } from 'lucide-react';

interface TableReservationProps {
  addToast: (msg: string, type: 'success' | 'info') => void;
}

export default function TableReservation({ addToast }: TableReservationProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please provide a valid phone number';
    }

    if (!formData.date) newErrors.date = 'Reservation date is required';
    if (!formData.time) newErrors.time = 'Preferred time slot is required';
    if (formData.guests < 1 || formData.guests > 12) newErrors.guests = 'Please book for 1 to 12 guests';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 2 : value,
    }));
    // Clear field error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Save reservation details to local storage
      const existing = localStorage.getItem('coffee_reservations');
      const list = existing ? JSON.parse(existing) : [];
      list.push({ ...formData, id: Date.now() });
      localStorage.setItem('coffee_reservations', JSON.stringify(list));

      setIsSuccess(true);
      addToast(`Table reserved successfully for ${formData.guests} guests!`, 'success');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: 2,
      notes: '',
    });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="reservation-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Input - Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                    errors.name ? 'border-rose-500 focus:ring-rose-500/20' : 'border-amber-900/10 dark:border-white/10 focus:ring-amber-500/20 focus:border-amber-700'
                  } rounded-xl shadow-sm outline-none focus:ring-4 transition-all text-sm text-text-charcoal dark:text-white`}
                />
              </div>
              {errors.name && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.name}</span>}
            </div>

            {/* Inputs - Email & Phone in a grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="johndoe@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                      errors.email ? 'border-rose-500 focus:ring-rose-500/20' : 'border-amber-900/10 dark:border-white/10 focus:ring-amber-500/20 focus:border-amber-700'
                    } rounded-xl shadow-sm outline-none focus:ring-4 transition-all text-sm text-text-charcoal dark:text-white`}
                  />
                </div>
                {errors.email && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.email}</span>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                      errors.phone ? 'border-rose-500 focus:ring-rose-500/20' : 'border-amber-900/10 dark:border-white/10 focus:ring-amber-500/20 focus:border-amber-700'
                    } rounded-xl shadow-sm outline-none focus:ring-4 transition-all text-sm text-text-charcoal dark:text-white`}
                  />
                </div>
                {errors.phone && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.phone}</span>}
              </div>
            </div>

            {/* Inputs - Date, Time, Guest in a grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label htmlFor="date" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Reservation Date
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={handleInputChange}
                    className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                      errors.date ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                    } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/20 transition-all text-sm text-text-charcoal dark:text-white`}
                  />
                </div>
                {errors.date && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.date}</span>}
              </div>

              <div>
                <label htmlFor="time" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Time Slot
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Clock className="w-4 h-4" />
                  </span>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                      errors.time ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                    } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/20 transition-all text-sm text-text-charcoal dark:text-white`}
                  >
                    <option value="" className="text-gray-700 dark:text-coffee-dark">Select a time</option>
                    <option value="08:00 AM" className="text-gray-700 dark:text-coffee-dark">08:00 AM</option>
                    <option value="09:30 AM" className="text-gray-700 dark:text-coffee-dark">09:30 AM</option>
                    <option value="11:00 AM" className="text-gray-700 dark:text-coffee-dark">11:00 AM</option>
                    <option value="12:30 PM" className="text-gray-700 dark:text-coffee-dark">12:30 PM</option>
                    <option value="02:00 PM" className="text-gray-700 dark:text-coffee-dark">02:00 PM</option>
                    <option value="03:30 PM" className="text-gray-700 dark:text-coffee-dark">03:30 PM</option>
                    <option value="05:00 PM" className="text-gray-700 dark:text-coffee-dark">05:00 PM</option>
                    <option value="06:30 PM" className="text-gray-700 dark:text-coffee-dark">06:30 PM</option>
                    <option value="08:00 PM" className="text-gray-700 dark:text-coffee-dark">08:00 PM</option>
                  </select>
                </div>
                {errors.time && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.time}</span>}
              </div>

              <div>
                <label htmlFor="guests" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Number of Guests
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                    <Users className="w-4 h-4" />
                  </span>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className={`w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-black/10 border ${
                      errors.guests ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                    } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/20 transition-all text-sm text-text-charcoal dark:text-white`}
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                      <option key={n} value={n} className="text-gray-700 dark:text-coffee-dark">
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.guests && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.guests}</span>}
              </div>
            </div>

            {/* Input - Notes */}
            <div>
              <label htmlFor="notes" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Special Requests or Dietary Restrictions (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="High chair for a baby, window seat, dairy allergy, gluten intolerance etc..."
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white/50 dark:bg-black/10 border border-amber-900/10 dark:border-white/10 focus:border-amber-700 focus:ring-4 focus:ring-amber-500/20 rounded-xl shadow-sm outline-none transition-all text-sm text-text-charcoal dark:text-white resize-none"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              id="book-table-btn"
              type="submit"
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-amber-700 hover:bg-amber-600 text-white font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Book Table Now
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            key="reservation-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center p-8 bg-amber-500/5 dark:bg-white/5 border border-amber-700/20 rounded-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="p-4 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full mb-4 shadow-md"
            >
              <CheckCircle2 className="w-12 h-12" />
            </motion.div>

            <h3 className="text-2xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-2">
              Table Reserved Successfully!
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md leading-relaxed mb-6">
              Thank you, <strong className="text-amber-900 dark:text-amber-300">{formData.name}</strong>. Your reservation for <strong className="text-amber-900 dark:text-amber-300">{formData.guests} guests</strong> is confirmed for <strong className="text-amber-900 dark:text-amber-300">{formData.date}</strong> at <strong className="text-amber-900 dark:text-amber-300">{formData.time}</strong>.
            </p>

            <div className="w-full bg-white/60 dark:bg-black/15 p-4 rounded-xl border border-amber-900/5 dark:border-white/5 text-left text-xs space-y-2 font-mono mb-6 max-w-sm">
              <div className="flex justify-between border-b border-dashed border-gray-300 dark:border-gray-700 pb-1.5">
                <span className="text-gray-400 uppercase">Guest Name:</span>
                <span className="text-text-charcoal dark:text-white font-bold">{formData.name}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-gray-300 dark:border-gray-700 pb-1.5">
                <span className="text-gray-400 uppercase">Total Guests:</span>
                <span className="text-text-charcoal dark:text-white font-bold">{formData.guests} Pax</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-gray-300 dark:border-gray-700 pb-1.5">
                <span className="text-gray-400 uppercase">Date & Time:</span>
                <span className="text-text-charcoal dark:text-white font-bold">{formData.date} @ {formData.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 uppercase">Phone No:</span>
                <span className="text-text-charcoal dark:text-white font-bold">{formData.phone}</span>
              </div>
            </div>

            <button
              id="reserve-another-btn"
              onClick={resetForm}
              className="px-6 py-2.5 bg-amber-900/10 hover:bg-amber-900/20 text-amber-900 dark:text-amber-300 dark:bg-white/5 dark:hover:bg-white/10 font-bold uppercase tracking-wider text-xs rounded-full transition-colors"
            >
              Book Another Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
