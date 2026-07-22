/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageSquare } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('f1'); // Default open first FAQ

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filteredFAQs = FAQ_ITEMS.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
          <Search className="w-5 h-5" />
        </span>
        <input
          id="faq-search-input"
          type="text"
          placeholder="Search frequently asked questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white/40 dark:bg-black/10 border border-amber-900/10 dark:border-white/10 rounded-full shadow-sm outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-700 transition-all text-sm text-text-charcoal dark:text-white"
        />
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq, i) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-amber-900/5 dark:border-white/5 overflow-hidden shadow-sm transition-all duration-300"
              >
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleExpand(faq.id)}
                  className={`w-full flex items-center justify-between p-5 text-left transition-colors font-medium text-sm md:text-base ${
                    isExpanded
                      ? 'bg-amber-700/5 text-amber-900 dark:text-amber-300 font-bold'
                      : 'bg-white/40 dark:bg-coffee-dark/20 text-amber-950 hover:bg-white/60 dark:text-amber-100 dark:hover:bg-coffee-dark/30'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-amber-700 dark:text-amber-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-5 bg-white/20 dark:bg-black/5 text-sm leading-relaxed text-gray-500 dark:text-gray-400 font-light border-t border-amber-900/5 dark:border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="text-center py-10 bg-white/20 dark:bg-black/5 rounded-2xl border border-dashed border-gray-300 dark:border-gray-800">
            <MessageSquare className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">No matches found for "{searchQuery}"</p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">Try searching another keyword (e.g., beans, organic, table)</p>
          </div>
        )}
      </div>
    </div>
  );
}
