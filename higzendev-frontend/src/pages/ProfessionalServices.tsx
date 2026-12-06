import React from 'react';
import { Heart, Lightbulb, Target, TrendingUp } from 'lucide-react';
import ServiceGoalDetailLayout, { ServiceGoalDetailConfig } from '../components/ServiceGoalDetailLayout';

const professionalServicesConfig: ServiceGoalDetailConfig = {
  seoTitle: 'Professional IT & Business Consulting Services | HigzenDev',
  seoDescription:
    'Strategic business consulting, technical architecture design, process optimization, and enterprise digital transformation by HigzenDev.',
  canonical: 'https://higzendev.com/services/professional-services',
  badge: 'Strategic & Technical Advisory',
  titlePrefix: 'Professional',
  titleHighlight: 'Services',
  subtitle:
    'Strategic consulting and principal-level technical expertise to optimize organizational performance, modernize legacy workflows, and accelerate business growth.',
  heroIcon: Heart,
  metrics: [
    { value: '150+', label: 'Advisories Led' },
    { value: '3.2x', label: 'Avg ROI Impact' },
    { value: '15+', label: 'Industry Verticals' },
  ],
  featuresHeading: 'Comprehensive Consulting Solutions',
  featuresSubheading:
    'Aligning technology strategy, architecture decisions, and operational workflows directly with measurable business outcomes.',
  features: [
    {
      icon: Lightbulb,
      title: 'Business Consulting',
      description:
        'Strategic guidance to help leadership make confident technology investments, streamline operations, and unlock sustainable revenue growth.',
      colorClass: 'text-amber-600 dark:text-amber-400',
      bgClass: 'bg-amber-500/10 border-amber-500/25',
      borderHoverClass: 'hover:border-amber-400/60',
    },
    {
      icon: Target,
      title: 'Technical Consulting',
      description:
        'Principal-level advice on distributed architecture, stack selection, AI adoption, and cloud migration strategies tailored to your scale.',
      colorClass: 'text-sky-600 dark:text-sky-400',
      bgClass: 'bg-sky-500/10 border-sky-500/25',
      borderHoverClass: 'hover:border-sky-400/60',
    },
    {
      icon: TrendingUp,
      title: 'Process Optimization',
      description:
        'Audit and automate bottlenecks across engineering and business operations to boost throughput, cut waste, and elevate quality.',
      colorClass: 'text-emerald-600 dark:text-emerald-400',
      bgClass: 'bg-emerald-500/10 border-emerald-500/25',
      borderHoverClass: 'hover:border-emerald-400/60',
    },
    {
      icon: Heart,
      title: 'Digital Transformation',
      description:
        'Guide your enterprise smoothly from legacy systems to modern cloud-native and AI-enabled platforms with zero operational disruption.',
      colorClass: 'text-rose-600 dark:text-rose-400',
      bgClass: 'bg-rose-500/10 border-rose-500/25',
      borderHoverClass: 'hover:border-rose-400/60',
    },
  ],
  checklistHeading: 'Our Consulting Services',
  checklistGroups: [
    {
      title: 'Business Consulting',
      items: [
        'Strategic Planning & Roadmapping',
        'Business Process Analysis',
        'Market Research & Feasibility Analysis',
        'Digital Strategy Development',
        'Enterprise Change Management',
      ],
    },
    {
      title: 'Technical Consulting',
      items: [
        'Technology Architecture Design',
        'System Integration Planning',
        'Security Assessment & Compliance Planning',
        'Performance Optimization Audits',
        'Technology Roadmap Development',
      ],
    },
  ],
  processHeading: 'Our Consulting Approach',
  processSubheading: 'A structured 3-phase methodology built to deliver actionable clarity and execution speed.',
  processSteps: [
    {
      number: '1',
      title: 'Assess',
      description: 'Analyze your current systems, bottlenecks, and high-leverage growth opportunities.',
    },
    {
      number: '2',
      title: 'Design',
      description: 'Craft tailored technical architectures, operational playbooks, and phased execution roadmaps.',
    },
    {
      number: '3',
      title: 'Implement',
      description: 'Partner with your teams through execution, governance, and continuous performance optimization.',
    },
  ],
  ctaTitle: 'Transform Your Business Strategy Today',
  ctaDescription:
    'Book a strategic advisory session with our principal consultants to map out your technical and operational roadmap.',
};

const ProfessionalServices: React.FC = () => {
  return <ServiceGoalDetailLayout config={professionalServicesConfig} />;
};

export default ProfessionalServices;
