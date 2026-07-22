/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ContactViewProps {
  addToast: (msg: string, type: 'success' | 'info') => void;
}

export default function ContactView({ addToast }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your full name';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Please enter a message subject';
    if (!formData.message.trim()) newErrors.message = 'Please type your message';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Save contact submission locally
      const existing = localStorage.getItem('coffee_contact_messages');
      const messages = existing ? JSON.parse(existing) : [];
      messages.push({ ...formData, id: Date.now() });
      localStorage.setItem('coffee_contact_messages', JSON.stringify(messages));

      setIsSuccess(true);
      addToast('Message sent! Our support guild will contact you soon.', 'success');
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="space-y-16 py-12 pb-24">
      {/* Contact Header */}
      <section className="text-center space-y-4">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Get In Touch
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-amber-950 dark:text-amber-100">
          Contact Brew & Blend
        </h1>
        <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
      </section>

      {/* Main Grid: Info Details & Form */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6">
              Our Contact Information
            </h2>

            {[
              {
                icon: MapPin,
                title: 'Café Location',
                content: '142 Bleecker Street, Greenwich Village, New York, NY 10012',
                sub: 'Conveniently situated in the historic core of NYC.',
              },
              {
                icon: Phone,
                title: 'Phone Number',
                content: '+1 (212) 555-0198',
                sub: 'Available for pickup orders & custom catering.',
              },
              {
                icon: Mail,
                title: 'Email Address',
                content: 'hello@brewblendcoffee.com',
                sub: 'For feedback, partnerships, and bulk reservations.',
              },
              {
                icon: Clock,
                title: 'Business Hours',
                content: 'Mon-Fri: 6 AM - 9 PM | Sat-Sun: 7 AM - 10 PM',
                sub: 'Cozy fireplace is lit on cold days!',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex gap-4 p-5 rounded-2xl glass-card border border-amber-900/5 dark:border-white/5 shadow-sm"
                >
                  <div className="p-3 bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 rounded-xl h-fit">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                      {card.title}
                    </h3>
                    <p className="text-sm text-amber-950 dark:text-gray-100 font-medium mt-1">
                      {card.content}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 font-light font-mono">
                      {card.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 p-8 shadow-xl">
            <h2 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6">
              Send Us a Message
            </h2>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Grid Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/50 dark:bg-black/10 border ${
                          errors.name ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                        } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
                      />
                      {errors.name && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.name}</span>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="johndoe@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/50 dark:bg-black/10 border ${
                          errors.email ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                        } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
                      />
                      {errors.email && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Catering request, business feedback, supplier proposal..."
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-white/50 dark:bg-black/10 border ${
                        errors.subject ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                      } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white`}
                    />
                    {errors.subject && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.subject}</span>}
                  </div>

                  {/* Message Input */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                      Message Body
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Type your questions or feedback here, we typically reply in under 24 hours."
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-white/50 dark:bg-black/10 border ${
                        errors.message ? 'border-rose-500' : 'border-amber-900/10 dark:border-white/10 focus:border-amber-700'
                      } rounded-xl shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 transition-all text-sm text-text-charcoal dark:text-white resize-none`}
                    />
                    {errors.message && <span className="text-xs text-rose-500 mt-1 font-medium block">{errors.message}</span>}
                  </div>

                  {/* Submit button */}
                  <motion.button
                    id="contact-submit-btn"
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-amber-700 hover:bg-amber-600 text-white font-bold uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="p-4 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full mb-4 shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed mb-6">
                    Thank you, <strong className="text-amber-900 dark:text-amber-300">{formData.name}</strong>. Your inquiries about "{formData.subject}" have been stored, and our team will contact you back shortly.
                  </p>
                  <button
                    id="contact-send-another-btn"
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-amber-900/10 hover:bg-amber-900/20 text-amber-900 dark:text-amber-300 dark:bg-white/5 dark:hover:bg-white/10 font-bold uppercase tracking-wider text-xs rounded-full transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Embedded Google Map Iframe Section */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="rounded-3xl overflow-hidden shadow-lg border border-amber-900/10 dark:border-white/5 h-96">
          <iframe
            id="google-maps-embed"
            title="Brew & Blend Coffee Greenwich Village Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.1979450334863!2d-74.0016487845943!3d40.7290159793306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598f62c3e1db%3A0xd609ff0431cf65a1!2sBleecker%20St%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1684346743900!5m2!1sen!2sus"
            className="w-full h-full border-0 grayscale dark:invert dark:contrast-90"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
