import React from 'react';
import { Briefcase, GraduationCap, Heart, Home, Palmtree, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Briefcase,
      title: 'Competitive Compensation',
      description: 'Market-leading salary packages reviewed regularly with performance-linked bonuses.',
      color: 'text-sky-600 dark:text-sky-400',
      bg: 'bg-sky-500/10 border-sky-500/25',
      hoverBorder: 'hover:border-sky-400/60',
    },
    {
      icon: Heart,
      title: 'Health & Wellness Support',
      description: 'Comprehensive medical support and wellness allowances for you and your family.',
      color: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/25',
      hoverBorder: 'hover:border-rose-400/60',
    },
    {
      icon: Palmtree,
      title: 'Flexible Time Off',
      description: 'Generous paid leave, sick leave, and flexible working hours built around outcomes.',
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/25',
      hoverBorder: 'hover:border-emerald-400/60',
    },
    {
      icon: Home,
      title: 'Remote-First Setup',
      description: 'Work from anywhere with async-friendly workflows and home-office hardware stipends.',
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/25',
      hoverBorder: 'hover:border-purple-400/60',
    },
    {
      icon: GraduationCap,
      title: 'Learning & Certs Budget',
      description: 'Annual allowance for AWS/GCP certifications, technical books, courses, and conferences.',
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/25',
      hoverBorder: 'hover:border-amber-400/60',
    },
    {
      icon: TrendingUp,
      title: 'Fast Career Growth',
      description: 'Clear engineering ladders, 1-on-1 principal mentorship, and direct leadership ownership.',
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/25',
      hoverBorder: 'hover:border-blue-400/60',
    },
  ];

  return (
    <section className="py-20 bg-background dark:bg-background border-b border-border/40 relative overflow-hidden transition-colors duration-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">
            Perks &amp; Support
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white tracking-tight">
            Benefits &amp;{' '}
            <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Perks
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            We invest in our engineers and designers so they can do the best work of their careers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`bg-card dark:bg-slate-900/70 p-7 rounded-2xl border border-border/80 dark:border-white/10 ${benefit.hoverBorder} shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group`}
              >
                <div
                  className={`w-13 h-13 p-3 rounded-xl ${benefit.bg} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-6 h-6 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-2.5 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
