/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            onComplete();
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-cream dark:bg-[#150D09]"
        >
          <div className="relative flex flex-col items-center">
            {/* Custom Steam Effect */}
            <div className="flex gap-1 mb-1 justify-center h-8">
              <span className="w-1 h-6 bg-amber-700/40 rounded-full animate-steam" style={{ animationDelay: '0s' }}></span>
              <span className="w-1 h-8 bg-amber-700/60 rounded-full animate-steam" style={{ animationDelay: '0.4s' }}></span>
              <span className="w-1 h-5 bg-amber-700/30 rounded-full animate-steam" style={{ animationDelay: '0.2s' }}></span>
            </div>

            {/* Coffee Cup Container */}
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 2, -2, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative p-6 bg-white dark:bg-coffee-dark rounded-full shadow-2xl border-4 border-amber-800"
            >
              <Coffee className="w-16 h-16 text-amber-700 dark:text-amber-400" />
            </motion.div>

            <h1 className="mt-6 text-2xl font-display font-bold tracking-tight text-coffee-primary dark:text-latte-beige">
              Brewing Fresh Experiences...
            </h1>
            <p className="mt-1 text-sm text-amber-900/60 dark:text-amber-200/50 font-mono">
              Grinding beans, heating water, texturing milk
            </p>

            {/* Progress Bar Container */}
            <div className="mt-8 w-64 h-2 bg-amber-900/10 dark:bg-amber-100/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-amber-700 dark:bg-amber-400 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeInOut' }}
              />
            </div>
            <span className="mt-2 text-xs font-mono text-amber-800 dark:text-amber-300">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
