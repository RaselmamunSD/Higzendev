import React from 'react';
import { Heart, Target, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyJoinUsSection = () => {
  const reasons = [
    {
      icon: Heart,
      title: 'Make a Real Difference',
      description: 'Build cutting-edge software and AI systems that solve mission-critical challenges for global businesses.',
      color: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/25',
      hoverBorder: 'hover:border-rose-400/60',
    },
    {
      icon: Target,
      title: 'Meaningful Work',
      description: 'Every line of code and interface you craft creates measurable product impact and long-term scale.',
      color: 'text-sky-600 dark:text-sky-400',
      bg: 'bg-sky-500/10 border-sky-500/25',
      hoverBorder: 'hover:border-sky-400/60',
    },
    {
      icon: Users,
      title: 'Collaborative Culture',
      description: 'Work alongside senior engineers, architects, and designers in a transparent, low-ego remote culture.',
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/25',
      hoverBorder: 'hover:border-purple-400/60',
    },
    {
      icon: Zap,
      title: 'Innovation First',
      description: 'Ship with modern tech stacks including React, Next.js, FastAPI, LangChain, Kubernetes, and AWS.',
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/25',
      hoverBorder: 'hover:border-emerald-400/60',
    },
  ];

  return (
    <section
      id="why-join-us"
      className="py-20 bg-muted/30 dark:bg-muted/10 border-y border-border/40 relative overflow-hidden transition-colors duration-200 scroll-mt-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">
            Our Culture
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white tracking-tight">
            Why Join{' '}
            <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              HigzenDev?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            We offer more than a role — we provide a high-trust engineering environment where your craft thrives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`bg-card dark:bg-slate-900/70 p-7 rounded-2xl border border-border/80 dark:border-white/10 ${reason.hoverBorder} shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group`}
              >
                <div
                  className={`w-13 h-13 p-3 rounded-xl ${reason.bg} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-6 h-6 ${reason.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-2.5 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyJoinUsSection;
