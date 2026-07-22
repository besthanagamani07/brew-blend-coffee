/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Target, Eye, Users, Sparkles, HeartHandshake, ShieldAlert } from 'lucide-react';

export default function AboutView() {
  const teamMembers = [
    {
      name: 'Liam Vance',
      role: 'Founder & Master Roaster',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      bio: 'Traveled through Central America and East Africa sourcing the premium Arabica coffee varieties.',
    },
    {
      name: 'Sophia Chen',
      role: 'Head Barista & Latte Artist',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
      bio: 'An award-winning foam specialist who transforms lattes into gorgeous canvas paintings.',
    },
    {
      name: 'Marco Rossi',
      role: 'Head Pastry Chef',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
      bio: 'Bakes artisan croissants, sourdoughs, and tiramisu from scratch before the sun rises.',
    },
    {
      name: 'Chloe Miller',
      role: 'Community & Events Lead',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150',
      bio: 'Fosters our local remote worker hubs, live open mics, and acoustic music programs.',
    },
  ];

  const highlights = [
    {
      title: 'Ethical Direct-Trade Sourcing',
      desc: 'We cut out middlemen entirely, paying up to 40% above fair-trade market premiums directly to small farm cooperatives.',
    },
    {
      title: 'Sustainable Green Operations',
      desc: 'Our roasting facility runs on 100% solar energy, and our takeaway packaging is fully plant-based and compostable.',
    },
    {
      title: 'Inclusivity & Warm Ambiance',
      desc: 'We are a community-centric sanctuary welcoming all walks of life. A peaceful space designed to spark joy and focus.',
    },
  ];

  return (
    <div className="space-y-24 py-12 pb-24">
      {/* Intro Header Banner */}
      <section className="relative h-64 rounded-3xl overflow-hidden bg-[#150D09] flex items-center justify-center text-center px-6">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark via-coffee-dark/80 to-transparent" />
        <div className="relative space-y-3 max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent-gold">
            Learn Our Story
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">
            Brewing Perfect Coffee, Growing Healthy Communities
          </h1>
        </div>
      </section>

      {/* Main Story Block */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-amber-950 dark:text-amber-100">
              The Genesis of Brew & Blend
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-light">
              Founded in 2018 by Liam Vance, Brew & Blend started as a tiny coffee stand with a giant ambition: to roast, extract, and serve coffee that is completely untarnished by mass manufacturing methods. Liam wanted to create a neighborhood café that felt like a natural extension of home—a community harbor where folks could read, collaborate, code, or simply listen to beautiful vinyl jazz over high-fidelity espresso.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-light">
              Today, while our reach has slightly expanded, our single-minded philosophy remains unchanged: to handle every cup with the utmost mechanical precision, to treat our farmers with the deepest economic dignity, and to foster human connections across our espresso bars.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800"
              alt="Crafting roasted coffee beans"
              className="rounded-3xl shadow-xl w-full h-[380px] object-cover border border-amber-900/10 dark:border-white/5"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Bento Cards */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 space-y-4"
          >
            <div className="p-3 bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 rounded-full inline-block">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-100">
              Our Sincere Mission
            </h3>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-light">
              To roast and extract the absolute pinnacle of single-origin coffee with mathematical precision and artistic foam integrity, while guaranteeing fair economic compensation to our global grower families and cultivating cozy, creative spaces for our neighborhood to flourish.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-3xl glass-card border border-amber-900/10 dark:border-white/5 space-y-4"
          >
            <div className="p-3 bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 rounded-full inline-block">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-amber-950 dark:text-amber-100">
              Our Vision
            </h3>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-light">
              To serve as the global blueprint for modern, responsible full-circle hospitality. We envision a future where carbon-neutral micro-roasting, sustainable direct-trade agreements, and beautiful mid-century glassmorphism co-work spaces live together in perfect synergy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - Detailed highlights */}
      <section className="py-20 bg-amber-900/5 dark:bg-black/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Values & Integrity
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-950 dark:text-amber-100">
              Why Choose Our Artisanal Roastery
            </h2>
            <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="p-8 rounded-2xl glass-card border border-amber-900/10 dark:border-white/5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-mono text-xs font-bold uppercase">
                    <Sparkles className="w-4 h-4 text-accent-gold" />
                    <span>Highlight {i + 1}</span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-amber-950 dark:text-amber-100">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Passionate Guild
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-950 dark:text-amber-100">
            Meet Our Exceptional Coffee Team
          </h2>
          <div className="w-16 h-1 bg-amber-700 dark:bg-amber-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl glass-card border border-amber-900/10 dark:border-white/5 hover:border-amber-700/35 transition-colors"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-amber-100 dark:border-amber-950/40 shadow-md mb-4"
                referrerPolicy="no-referrer"
              />
              <h3 className="text-lg font-serif font-bold text-amber-950 dark:text-amber-100">
                {member.name}
              </h3>
              <p className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-3">
                {member.role}
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
