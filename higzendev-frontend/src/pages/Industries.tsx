import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import ClientSuccessSection from '../components/ClientSuccessSection';
import SalesStatisticsSection from '../components/SalesStatisticsSection';
import CaseStudiesSection from '../components/CaseStudiesSection';
import IndustriesSection from '../components/IndustriesSection';
import IndustryExpertiseSection from '../components/IndustryExpertiseSection';
import SuccessStoriesSection from '../components/SuccessStoriesSection';
import { ShieldCheck, Zap, TrendingUp } from 'lucide-react';

const Industries: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <SEO 
        title="Enterprise Industry Solutions & Digital Transformation | HigzenDev"
        description="HigzenDev delivers custom software and AI engineering across FinTech, HealthTech, E-Commerce, Logistics, SaaS, and High-Growth tech enterprises."
        canonical="https://higzendev.com/industries"
      />
      <Header />
      <main className="flex-grow">
        
        {/* Futuristic Industries Hero Section with Team Collaboration Background */}
        <section className="relative min-h-[550px] lg:min-h-[620px] flex items-center justify-center overflow-hidden bg-[#040711] border-b border-border/40 py-20 lg:py-28">
          
          {/* Background Image: HigzenDev Team Collaboration Banner */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full h-full"
            >
              <img
                src="/images/industries-hero-team.webp"
                alt="HigzenDev Engineering Team Delivering Industry Solutions"
                className="w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.06] saturate-[1.05]"
                loading="eager"
              />
            </motion.div>

            {/* Ambient Lighting & Glows */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary/15 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-[450px] h-[300px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />

            {/* Light translucent scrim so the background team photo stays clear while text remains crisp */}
            <div className="absolute inset-0 bg-[#040711]/40" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#040711]/55 via-[#040711]/25 to-[#040711]/65" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 max-w-4xl">
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] mb-6 drop-shadow-md"
            >
              Industries We{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
                Transform & Scale
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-100 max-w-3xl mx-auto leading-relaxed mb-8 font-medium drop-shadow"
            >
              Empowering global leaders with mission-critical software, sovereign AI workflows, and high-concurrency cloud architectures tailored to specific industry demands.
            </motion.p>

            {/* Trust Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-white"
            >
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/65 border border-white/20 shadow-md backdrop-blur-md">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>FinTech & HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/65 border border-white/20 shadow-md backdrop-blur-md">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>High-Throughput Architectures</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/65 border border-white/20 shadow-md backdrop-blur-md">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span>Measurable Business ROI</span>
              </div>
            </motion.div>

          </div>
        </section>

        <IndustryExpertiseSection />
        <ClientSuccessSection />
        <SuccessStoriesSection />
        <SalesStatisticsSection />
        <CaseStudiesSection />
        <IndustriesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Industries;
