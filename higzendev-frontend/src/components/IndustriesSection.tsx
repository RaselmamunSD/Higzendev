import React from 'react';
import { 
  Building2, HeartPulse, Film, HeartHandshake, 
  Store, UtensilsCrossed, ShoppingCart, GraduationCap, 
  Ticket, Wallet, Home, Plane, CheckCircle 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const IndustriesSection = () => {
  const industries = [
    { name: 'Corporate', icon: Building2, desc: 'Enterprise solutions and corporate portals', color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'hover:border-blue-500/50' },
    { name: 'Healthcare', icon: HeartPulse, desc: 'Medical software and patient management', color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'hover:border-rose-500/50' },
    { name: 'Media & Ent.', icon: Film, desc: 'Streaming platforms and media distribution', color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'hover:border-purple-500/50' },
    { name: 'Nonprofit', icon: HeartHandshake, desc: 'Donation systems and volunteer portals', color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'hover:border-emerald-500/50' },
    { name: 'B2B & B2C', icon: Store, desc: 'Marketplaces and business portals', color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'hover:border-orange-500/50' },
    { name: 'Food & Dining', icon: UtensilsCrossed, desc: 'Restaurant management and delivery apps', color: 'text-red-500', bg: 'bg-red-500/10', border: 'hover:border-red-500/50' },
    { name: 'eCommerce', icon: ShoppingCart, desc: 'Online stores and retail solutions', color: 'text-cyan-500', bg: 'bg-cyan-500/10', border: 'hover:border-cyan-500/50' },
    { name: 'Education', icon: GraduationCap, desc: 'E-learning platforms and LMS', color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'hover:border-yellow-500/50' },
    { name: 'Events', icon: Ticket, desc: 'Ticketing and event management', color: 'text-pink-500', bg: 'bg-pink-500/10', border: 'hover:border-pink-500/50' },
    { name: 'Finance', icon: Wallet, desc: 'Fintech apps and banking solutions', color: 'text-green-500', bg: 'bg-green-500/10', border: 'hover:border-green-500/50' },
    { name: 'Real Estate', icon: Home, desc: 'Property listings and agency tools', color: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'hover:border-indigo-500/50' },
    { name: 'Travel', icon: Plane, desc: 'Booking systems and travel portals', color: 'text-sky-500', bg: 'bg-sky-500/10', border: 'hover:border-sky-500/50' }
  ];

  return (
    <section className="pt-14 pb-6 sm:pt-16 sm:pb-8 bg-muted/30 dark:bg-muted/10 relative overflow-hidden border-y border-border/40 transition-colors duration-200">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Heading: Industries We Serve */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-3 block">Domains We Master</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">
            Industries We <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">Serve</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-muted-foreground leading-relaxed">
            We transform the digital ecosystem across diverse industries with tailored, cutting-edge technology solutions.
          </p>
        </div>

        {/* 12 Industry Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <Card key={i} className={`group bg-card border border-border/80 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1.5 rounded-2xl ${ind.border}`}>
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto rounded-2xl ${ind.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                    <Icon className={ind.color} size={32} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {ind.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-muted-foreground leading-relaxed">
                    {ind.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Why Partner With Us Container */}
        <div className="bg-card dark:bg-gradient-to-r dark:from-primary/10 dark:via-card dark:to-primary/5 rounded-3xl p-8 md:p-12 border border-border/80 dark:border-primary/20 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-extrabold mb-8 text-center text-slate-900 dark:text-white">
              Why Partner With Us?
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Trusted global provider with 13+ years of experience",
                "Over 1850+ satisfied clients worldwide",
                "Experienced team of IT professionals",
                "Customized solutions to meet your specific needs"
              ].map((reason, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-muted/30 dark:bg-background/60 p-5 rounded-2xl border border-border/80 dark:border-border/50 hover:border-primary/40 shadow-sm transition-all">
                  <div className="bg-primary/10 text-primary p-2.5 rounded-xl flex items-center justify-center shrink-0">
                    <CheckCircle className="text-primary flex-shrink-0" size={20} />
                  </div>
                  <span className="text-slate-800 dark:text-foreground font-semibold text-sm sm:text-base">
                    {reason}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default IndustriesSection;
