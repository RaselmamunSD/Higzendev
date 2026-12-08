import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Code2, Cpu, Palette, Cloud, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';

const CareersHeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const featuredTeams = [
    {
      title: 'AI & LLM Engineering',
      roles: 'Senior AI & Data Engineers',
      icon: Cpu,
      color: 'text-sky-600 dark:text-sky-400',
      bg: 'bg-sky-500/10 border-sky-500/20',
    },
    {
      title: 'Full-Stack & Frontend',
      roles: 'React, Next.js & Distributed Backends',
      icon: Code2,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
    },
    {
      title: 'Product & UI/UX Design',
      roles: 'Design Systems & Product Craft',
      icon: Palette,
      color: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/20',
    },
    {
      title: 'Cloud & DevOps',
      roles: 'AWS, Kubernetes & SRE Automation',
      icon: Cloud,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
  ];

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-background via-muted/25 to-background dark:via-slate-950/50 border-b border-border/50 overflow-hidden">
      {/* Subtle single ambient tint */}
      <div className="absolute -top-28 left-1/3 w-[480px] h-[260px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Typography & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12]"
            >
              Build the Future of{' '}
              <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Software &amp; AI
              </span>{' '}
              With Us
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Join a focused collective of engineers, architects, and product designers crafting scalable cloud systems and AI platforms for ambitious teams worldwide.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1"
            >
              <Button
                type="button"
                size="lg"
                onClick={() => scrollToSection('open-positions')}
                className="bg-gradient-to-r from-primary to-blue-600 hover:opacity-95 text-white font-semibold px-7 py-6 rounded-xl shadow-md shadow-primary/20 group transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Explore Open Roles</span>
                <ArrowDown className="w-4 h-4 ml-2 group-hover:translate-y-0.5 transition-transform" />
              </Button>

              <Button
                type="button"
                size="lg"
                onClick={() => scrollToSection('why-join-us')}
                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-cyan-400 hover:border-primary/50 font-semibold px-7 py-6 rounded-xl shadow-sm transition-all duration-300"
              >
                <span>Why HigzenDev</span>
              </Button>
            </motion.div>

            {/* Clean Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-5 max-w-xl mx-auto lg:mx-0 border-t border-slate-200 dark:border-white/10"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">100%</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Remote-First</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-primary">98%</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Team Retention</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">6</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Open Roles</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-500">4.9 ★</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Culture Score</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Hiring Teams Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 shadow-xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-200/80 dark:border-white/10">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">Hiring Teams</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Select a team to view open roles</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Actively Hiring
                </span>
              </div>

              <div className="space-y-2.5">
                {featuredTeams.map((team) => {
                  const Icon = team.icon;
                  return (
                    <button
                      key={team.title}
                      type="button"
                      onClick={() => scrollToSection('open-positions')}
                      className="w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-muted/40 dark:bg-slate-800/60 border border-border/70 hover:border-primary/50 hover:bg-card transition-all duration-200 group text-left"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-10 h-10 rounded-xl ${team.bg} border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                          <Icon className={`w-5 h-5 ${team.color}`} />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                            {team.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{team.roles}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  Dhaka &amp; Global Remote
                </span>
                <span>48h Interview Turnaround</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CareersHeroSection;
