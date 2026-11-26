import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Link } from 'react-router-dom';

interface CaseStudyProps {
  title: string;
  image: string;
  description: string;
  category: string;
  link: string;
}

const CaseStudyCard = ({ title, image, description, category, link }: CaseStudyProps) => {
  return (
    <Card className="group overflow-hidden bg-card border border-border/80 shadow-md hover:shadow-2xl hover:border-primary/40 rounded-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between">
      <div>
        <div className="h-48 bg-muted/30 overflow-hidden relative">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <CardHeader className="pt-5 pb-2">
          <div className="mb-2">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold border border-primary/20 inline-block">
              {category}
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-snug">
            {title}
          </h3>
        </CardHeader>
        <CardContent className="py-2">
          <p className="text-slate-600 dark:text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </CardContent>
      </div>
      <CardFooter className="pt-2 pb-6">
        <Button className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white font-semibold shadow-md transition-all duration-300 group-hover:translate-x-0.5" asChild>
          <Link to={link}>Explore More →</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

const CaseStudiesSection = () => {
  const caseStudies = [
    {
      title: "FinTech Pro",
      image: "/lovable-uploads/72ace780-45bd-4fc9-a7d4-43f9d6b33361.webp",
      description: "Revolutionary FinTech mobile banking solution with advanced security and 2.5M+ downloads.",
      category: "Financial Technology",
      link: "/case-study-details/fintech"
    },
    {
      title: "MediCare Plus",
      image: "/lovable-uploads/b44b4376-6a18-4433-9b0e-6719c11aa425.webp",
      description: "Advanced healthcare management system improving patient care across 50+ medical facilities.",
      category: "Healthcare Technology",
      link: "/case-study-details/healthcare"
    },
    {
      title: "RetailTech Hub",
      image: "/lovable-uploads/a364049e-ac00-4930-bd2f-53ac02e911d9.webp",
      description: "Next-generation e-commerce platform handling millions of transactions with 400% performance boost.",
      category: "E-commerce & Retail",
      link: "/case-study-details/ecommerce"
    },
    {
      title: "IndustrialTech IoT",
      image: "/lovable-uploads/e86d3e88-9e98-45c2-bae4-e324c827606f.webp",
      description: "Smart manufacturing IoT platform with AI-powered analytics saving $2.5M annually.",
      category: "Industrial IoT",
      link: "/case-study-details/manufacturing"
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden border-b border-border/40 transition-colors duration-200">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_50%)] pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-3 block">Our Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">
            Client Success <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">Stories</span>
          </h2>
          <p className="text-slate-600 dark:text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Transforming businesses through innovative technology solutions
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto mt-6 rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {caseStudies.map((study, index) => (
            <CaseStudyCard 
              key={index}
              title={study.title}
              image={study.image}
              description={study.description}
              category={study.category}
              link={study.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
