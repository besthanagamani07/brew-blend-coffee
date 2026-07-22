/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Info, Heart, ShoppingBag } from 'lucide-react';

export type ToastType = 'success' | 'info' | 'favorite' | 'cart';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface NotificationToastProps {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
}

export default function NotificationToast({ toasts, onClose }: NotificationToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Info;
          let iconColor = 'text-blue-500';
          let borderLeft = 'border-l-4 border-l-blue-500';

          if (toast.type === 'success') {
            Icon = CheckCircle;
            iconColor = 'text-emerald-500';
            borderLeft = 'border-l-4 border-l-emerald-500';
          } else if (toast.type === 'favorite') {
            Icon = Heart;
            iconColor = 'text-rose-500';
            borderLeft = 'border-l-4 border-l-rose-500';
          } else if (toast.type === 'cart') {
            Icon = ShoppingBag;
            iconColor = 'text-amber-600 dark:text-amber-400';
            borderLeft = 'border-l-4 border-l-amber-600 dark:border-l-amber-400';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
              className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl shadow-xl glass-card text-text-charcoal dark:text-white ${borderLeft}`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
                <span className="text-sm font-medium">{toast.message}</span>
              </div>
              <button
                id={`close-toast-${toast.id}`}
                onClick={() => onClose(toast.id)}
                className="ml-4 p-1 hover:bg-gray-100 dark:hover:bg-amber-950/20 rounded-lg text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
