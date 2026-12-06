import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar, Sparkles } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import SEO from './SEO';
import { Button } from '@/components/ui/button';

export interface ServiceGoalFeature {
  icon: React.ElementType;
  title: string;
  description: string;
  colorClass: string;
  bgClass: string;
  borderHoverClass: string;
}

export interface ServiceGoalStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceGoalChecklistGroup {
  title?: string;
  items: string[];
}

export interface ServiceGoalMetric {
  value: string;
  label: string;
}

export interface ServiceGoalDetailConfig {
  seoTitle: string;
  seoDescription: string;
  canonical: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  heroIcon: React.ElementType;
  metrics: ServiceGoalMetric[];
  featuresHeading: string;
  featuresSubheading: string;
  features: ServiceGoalFeature[];
  processHeading?: string;
  processSubheading?: string;
  processSteps?: ServiceGoalStep[];
  checklistHeading?: string;
  checklistGroups?: ServiceGoalChecklistGroup[];
  summaryCard?: {
    title: string;
    paragraphs: string[];
  };
  ctaTitle: string;
  ctaDescription: string;
}

const ServiceGoalDetailLayout: React.FC<{ config: ServiceGoalDetailConfig }> = ({ config }) => {
  const HeroIcon = config.heroIcon;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <SEO
        title={config.seoTitle}
        description={config.seoDescription}
        canonical={config.canonical}
      />
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-background via-muted/30 to-background dark:via-slate-950/60 border-b border-border/50 overflow-hidden">
          <div className="absolute -top-24 left-1/3 w-[520px] h-[280px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[380px] h-[240px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-6xl">
            {/* Top Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <Link
                to="/#business-goals"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-cyan-400 hover:border-primary/50 text-sm font-semibold shadow-sm transition-all duration-200 group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Services</span>
              </Link>
            </motion.div>

            <div className="text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-widest mb-6"
              >
                <HeroIcon className="w-3.5 h-3.5" />
                <span>{config.badge}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-6"
              >
                {config.titlePrefix ? `${config.titlePrefix} ` : ''}
                <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  {config.titleHighlight}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8"
              >
                {config.subtitle}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="flex flex-wrap items-center justify-center gap-4 mb-10"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-primary to-blue-600 hover:opacity-95 text-white px-7 py-6 text-base font-semibold rounded-xl shadow-md shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  <Link to="/request-quote" className="flex items-center gap-2">
                    <span>Get Custom Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-cyan-400 hover:border-primary/50 px-7 py-6 text-base font-semibold rounded-xl shadow-sm transition-all duration-300"
                >
                  <Link to="/schedule-meeting" className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Meeting</span>
                  </Link>
                </Button>
              </motion.div>

              {/* Key Metrics Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-6 border-t border-slate-200 dark:border-white/10"
              >
                {config.metrics.map((metric, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-2xl sm:text-3xl font-extrabold text-primary">{metric.value}</div>
                    <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Capabilities Grid */}
        <section className="py-16 sm:py-20 bg-muted/30 dark:bg-muted/10 border-b border-border/40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                {config.featuresHeading}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                {config.featuresSubheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {config.features.map((feature, idx) => {
                const FeatureIcon = feature.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`group bg-card dark:bg-slate-900/70 p-7 sm:p-8 rounded-2xl border border-border/80 dark:border-white/10 ${feature.borderHoverClass} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div className={`w-14 h-14 rounded-2xl ${feature.bgClass} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                      <FeatureIcon className={`w-7 h-7 ${feature.colorClass}`} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Deliverables Checklist & Process / Approach */}
        <section className="py-16 sm:py-20 bg-background border-b border-border/40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-12">
            {config.checklistGroups && config.checklistGroups.length > 0 && (
              <div className="bg-card dark:bg-slate-900/70 p-7 sm:p-10 rounded-3xl border border-border/80 dark:border-white/10 shadow-lg">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8 text-center sm:text-left">
                  {config.checklistHeading || 'What Is Included'}
                </h2>
                <div className={`grid grid-cols-1 ${config.checklistGroups.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-2'} gap-8`}>
                  {config.checklistGroups.map((group, gIdx) => (
                    <div key={gIdx}>
                      {group.title && (
                        <h3 className="text-lg font-bold text-primary mb-4">{group.title}</h3>
                      )}
                      <ul className="space-y-3.5">
                        {group.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span className="text-slate-700 dark:text-slate-300 text-sm sm:text-base font-medium">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {config.processSteps && config.processSteps.length > 0 && (
              <div>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
                    {config.processHeading || 'How We Deliver'}
                  </h2>
                  {config.processSubheading && (
                    <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                      {config.processSubheading}
                    </p>
                  )}
                </div>

                <div className={`grid grid-cols-1 ${config.processSteps.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'} gap-6`}>
                  {config.processSteps.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="bg-card dark:bg-slate-900/70 p-6 rounded-2xl border border-border/80 dark:border-white/10 shadow-sm hover:border-primary/40 hover:shadow-md transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white font-extrabold text-lg flex items-center justify-center mb-4 shadow-sm">
                        {step.number}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {config.summaryCard && (
              <div className="rounded-3xl bg-gradient-to-br from-primary/10 via-cyan-500/5 to-blue-600/10 border border-primary/20 p-7 sm:p-10">
                <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span>HigzenDev Advantage</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                  {config.summaryCard.title}
                </h3>
                <div className="space-y-3">
                  {config.summaryCard.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA with Back Button */}
        <section className="py-16 sm:py-20 bg-muted/30 dark:bg-muted/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="bg-card dark:bg-slate-900/80 border border-border/80 dark:border-white/10 rounded-3xl p-8 sm:p-12 text-center shadow-xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                {config.ctaTitle}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                {config.ctaDescription}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-primary to-blue-600 hover:opacity-95 text-white px-7 py-6 text-base font-semibold rounded-xl shadow-md shadow-primary/20"
                >
                  <Link to="/request-quote" className="flex items-center gap-2">
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-primary dark:hover:text-cyan-400 hover:border-primary/50 px-7 py-6 text-base font-semibold rounded-xl shadow-sm"
                >
                  <Link to="/#business-goals" className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Services</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceGoalDetailLayout;
