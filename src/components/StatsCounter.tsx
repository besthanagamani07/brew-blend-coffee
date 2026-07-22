/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, ElementType } from 'react';
import { motion } from 'motion/react';
import { Coffee, Users, Star, Award } from 'lucide-react';

interface StatItemProps {
  id: string;
  icon: ElementType;
  label: string;
  targetValue: number;
  suffix: string;
  decimals?: boolean;
}

function Counter({ targetValue, suffix, decimals }: { targetValue: number; suffix: string; decimals?: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = targetValue;
    if (start === end) return;

    const duration = 2000; // 2 seconds
    const incrementTime = 30;
    const totalSteps = Math.round(duration / incrementTime);
    const stepValue = end / totalSteps;

    const timer = setInterval(() => {
      start += stepValue;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [targetValue]);

  return (
    <span className="text-3xl md:text-4xl font-display font-extrabold text-amber-900 dark:text-amber-100">
      {decimals ? count.toFixed(1) : Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const stats = [
    {
      id: 'cups',
      icon: Coffee,
      label: 'Cups Served',
      targetValue: 10000,
      suffix: '+',
    },
    {
      id: 'customers',
      icon: Users,
      label: 'Happy Customers',
      targetValue: 5000,
      suffix: '+',
    },
    {
      id: 'rating',
      icon: Star,
      label: 'Overall Rating',
      targetValue: 4.9,
      suffix: '',
      decimals: true,
    },
    {
      id: 'menu',
      icon: Award,
      label: 'Menu Items',
      targetValue: 50,
      suffix: '+',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => {
        const IconComponent = stat.icon;
        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center justify-center p-6 rounded-2xl glass-card text-center"
          >
            <div className="p-3 bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 rounded-full mb-3 shadow-sm">
              <IconComponent className="w-6 h-6" />
            </div>
            <Counter targetValue={stat.targetValue} suffix={stat.suffix} decimals={stat.decimals} />
            <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mt-1">
              {stat.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
