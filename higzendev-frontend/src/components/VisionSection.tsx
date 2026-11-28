import React from 'react';

const VisionSection = () => {
  return (
    <section className="py-20 bg-muted/30 dark:bg-muted/10 text-foreground border-y border-border/40 transition-colors duration-200 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8 text-slate-900 dark:text-white leading-tight">
              How our Vision Became Reality
            </h2>
            <div className="rounded-3xl overflow-hidden border border-border/80 dark:border-white/10 shadow-xl bg-card p-2">
              <img 
                src="/lovable-uploads/53486b42-3a97-4b33-9947-cc3dc4e85b5c.webp" 
                alt="Team meeting"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="space-y-8">
              <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                Our company specializes in software outsourcing and provides robust,
                scalable, and efficient solutions to clients around the world.
              </p>
              
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900 dark:text-white">
                  Delivering Diverse Projects Across Industries for Numerous Companies
                </h3>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  Founded in 2016, HigzenDev provides IT consulting and software 
                  development services. With the help of a passionate team and talented 
                  individuals dedicated to positively impacting the world, HigzenDev's 
                  products help businesses grow and succeed. Our goal is to create digital 
                  experiences that will make your life simpler and more enjoyable.
                </p>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  With about 300 colleagues at hand, our focus is on providing innovative 
                  software development solutions that make life easier for people worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
