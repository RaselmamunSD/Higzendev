
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import CareersHeroSection from '../components/CareersHeroSection';
import WhyJoinUsSection from '../components/WhyJoinUsSection';
import BenefitsSection from '../components/BenefitsSection';
import OpenPositionsSection from '../components/OpenPositionsSection';

const Careers = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Careers at HigzenDev | Join Our Global Engineering Collective"
        description="Explore open roles in full-stack engineering, AI research, DevOps, and product design at HigzenDev Technologies. Work remotely with world-class teams."
        canonical="https://higzendev.com/careers"
      />
      <Header />
      <main className="flex-grow">
        <CareersHeroSection />
        <WhyJoinUsSection />
        <BenefitsSection />
        <OpenPositionsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Careers;
