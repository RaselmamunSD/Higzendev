import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Monitor, Heart, FileText, ArrowRight } from 'lucide-react';

interface ServiceBoxProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const ServiceBox = ({ icon, title, description, link }: ServiceBoxProps) => {
  return (
    <Card className="group bg-card border border-border/80 shadow-md hover:shadow-xl hover:border-primary/40 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
      <CardContent className="p-8 flex flex-col h-full justify-between">
        <div>
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
            {icon}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold mb-3 text-center text-slate-900 dark:text-white group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-slate-600 dark:text-muted-foreground mb-8 text-center text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>
        <div className="flex justify-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white font-semibold shadow-md rounded-xl group/btn">
            <Link to={link} className="flex items-center gap-2">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const BusinessGoalsSection = () => {
  const services = [
    {
      icon: <Monitor size={32} />,
      title: 'Staff Augmentation',
      description: 'We provide professional resources to organizations with established in-house IT competence for an extended workbench.',
      link: '/services/staff-augmentation'
    },
    {
      icon: <FileText size={32} />,
      title: 'Managed Applications',
      description: 'We support organizations that need a full-cycle tailor made software development partner based on specific project needs.',
      link: '/services/managed-applications'
    },
    {
      icon: <Heart size={32} />,
      title: 'Professional Services',
      description: 'We offer business consulting and technical consulting solutions intended to optimize your organization.',
      link: '/services/professional-services'
    }
  ];

  return (
    <section className="py-20 bg-muted/20 dark:bg-gradient-to-br dark:from-background dark:via-muted/20 dark:to-background relative overflow-hidden border-y border-border/40 transition-colors duration-200">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white tracking-tight leading-tight">
            Reach Your Business Goals With{' '}
            <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-muted-foreground leading-relaxed">
            Seasoned tech experts providing reliable software development services to match specified requirements, budgets and timeframes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceBox
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              link={service.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessGoalsSection;
