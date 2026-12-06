import React from 'react';
import { FileText, Rocket, Shield, Zap } from 'lucide-react';
import ServiceGoalDetailLayout, { ServiceGoalDetailConfig } from '../components/ServiceGoalDetailLayout';

const managedApplicationsConfig: ServiceGoalDetailConfig = {
  seoTitle: 'Managed Applications Services | Full-Cycle Software Delivery | HigzenDev',
  seoDescription:
    'End-to-end Managed Applications by HigzenDev. Full lifecycle custom software development, security compliance, DevOps automation, and 24/7 maintenance.',
  canonical: 'https://higzendev.com/services/managed-applications',
  badge: 'End-to-End Application Lifecycle',
  titlePrefix: 'Managed',
  titleHighlight: 'Applications',
  subtitle:
    'Complete application lifecycle management from architecture and custom build to cloud deployment and 24/7 maintenance — so you can focus entirely on your core business.',
  heroIcon: FileText,
  metrics: [
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '500+', label: 'Apps Delivered' },
    { value: '24/7', label: 'Active Monitoring' },
  ],
  featuresHeading: 'Comprehensive Application Management',
  featuresSubheading:
    'A dedicated engineering partner taking full ownership of architecture, delivery, security, and continuous evolution.',
  features: [
    {
      icon: Rocket,
      title: 'Full Development Lifecycle',
      description:
        'From discovery and UI/UX design to engineering, automated QA, and cloud rollout — we manage every milestone with transparent velocity.',
      colorClass: 'text-sky-600 dark:text-sky-400',
      bgClass: 'bg-sky-500/10 border-sky-500/25',
      borderHoverClass: 'hover:border-sky-400/60',
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description:
        'Enterprise security controls, automated vulnerability audits, and industry compliance baked into every deployment pipeline.',
      colorClass: 'text-emerald-600 dark:text-emerald-400',
      bgClass: 'bg-emerald-500/10 border-emerald-500/25',
      borderHoverClass: 'hover:border-emerald-400/60',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description:
        'Continuous telemetry, database tuning, and edge caching keep your applications responsive under peak enterprise traffic.',
      colorClass: 'text-amber-600 dark:text-amber-400',
      bgClass: 'bg-amber-500/10 border-amber-500/25',
      borderHoverClass: 'hover:border-amber-400/60',
    },
    {
      icon: FileText,
      title: 'Ongoing Maintenance',
      description:
        'Proactive dependency upgrades, zero-downtime patches, and rapid feature iterations keep your software competitive year-round.',
      colorClass: 'text-purple-600 dark:text-purple-400',
      bgClass: 'bg-purple-500/10 border-purple-500/25',
      borderHoverClass: 'hover:border-purple-400/60',
    },
  ],
  checklistHeading: 'Our Managed Services Include',
  checklistGroups: [
    {
      title: 'Engineering & Product Delivery',
      items: [
        'Custom Application Development',
        'Web Application Development',
        'Mobile Application Development',
        'API Development & Integration',
      ],
    },
    {
      title: 'Cloud, Data & Reliability',
      items: [
        'Database Design & Management',
        'Cloud Infrastructure Setup',
        'DevOps & CI/CD Implementation',
        'Application Monitoring & Support',
      ],
    },
  ],
  summaryCard: {
    title: 'Why Choose Managed Applications?',
    paragraphs: [
      'Our managed application services provide you with a dedicated engineering squad that operates as a seamless extension of your organization. We take full ownership of delivery quality, cloud reliability, and security posture.',
      'With proven agile methodologies and senior technical leadership, we ensure your applications remain scalable, maintainable, and aligned with your evolving business roadmap.',
    ],
  },
  ctaTitle: 'Need a Dedicated Application Partner?',
  ctaDescription:
    'Let us handle the complete engineering lifecycle of your mission-critical web, mobile, and cloud applications.',
};

const ManagedApplications: React.FC = () => {
  return <ServiceGoalDetailLayout config={managedApplicationsConfig} />;
};

export default ManagedApplications;
