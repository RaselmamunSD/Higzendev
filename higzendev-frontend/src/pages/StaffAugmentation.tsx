import React from 'react';
import { Monitor, Users, Code, Settings } from 'lucide-react';
import ServiceGoalDetailLayout, { ServiceGoalDetailConfig } from '../components/ServiceGoalDetailLayout';

const staffAugmentationConfig: ServiceGoalDetailConfig = {
  seoTitle: 'Staff Augmentation Services | Dedicated Senior Engineers | HigzenDev',
  seoDescription:
    'Scale your engineering capacity fast with HigzenDev Staff Augmentation. Integrate top 1% vetted developers, UI/UX designers, and cloud architects directly into your team.',
  canonical: 'https://higzendev.com/services/staff-augmentation',
  badge: 'Extended Engineering Workbench',
  titlePrefix: 'Staff',
  titleHighlight: 'Augmentation',
  subtitle:
    'Enhance your development velocity with top-tier vetted engineers, UI/UX designers, and cloud specialists who integrate seamlessly into your existing workflows.',
  heroIcon: Monitor,
  metrics: [
    { value: '48h', label: 'Talent Matching' },
    { value: '100+', label: 'Tech Stacks Covered' },
    { value: '98%', label: 'Client Retention' },
  ],
  featuresHeading: 'Why Choose Our Staff Augmentation Services?',
  featuresSubheading:
    'Get immediate access to senior technical specialists without long recruitment cycles or permanent hiring overhead.',
  features: [
    {
      icon: Users,
      title: 'Expert Talent Pool',
      description:
        'Access a curated network of experienced full-stack engineers, UI/UX designers, QA specialists, and DevOps architects ready to join your squad.',
      colorClass: 'text-sky-600 dark:text-sky-400',
      bgClass: 'bg-sky-500/10 border-sky-500/25',
      borderHoverClass: 'hover:border-sky-400/60',
    },
    {
      icon: Code,
      title: 'Technical Excellence',
      description:
        'Our professionals bring battle-tested expertise across modern frameworks, cloud-native architectures, and agile engineering best practices.',
      colorClass: 'text-purple-600 dark:text-purple-400',
      bgClass: 'bg-purple-500/10 border-purple-500/25',
      borderHoverClass: 'hover:border-purple-400/60',
    },
    {
      icon: Settings,
      title: 'Flexible Scaling',
      description:
        'Scale your team up or down seamlessly based on roadmap milestones and sprint velocity without long-term hiring overhead.',
      colorClass: 'text-emerald-600 dark:text-emerald-400',
      bgClass: 'bg-emerald-500/10 border-emerald-500/25',
      borderHoverClass: 'hover:border-emerald-400/60',
    },
    {
      icon: Monitor,
      title: 'Seamless Integration',
      description:
        'Our engineers adapt immediately to your Git workflows, Jira/Linear boards, Slack channels, and timezone overlaps for peak productivity.',
      colorClass: 'text-blue-600 dark:text-blue-400',
      bgClass: 'bg-blue-500/10 border-blue-500/25',
      borderHoverClass: 'hover:border-blue-400/60',
    },
  ],
  processHeading: 'Our Integration Process',
  processSubheading: 'From initial skill alignment to full sprint contribution in days, not months.',
  processSteps: [
    {
      number: '1',
      title: 'Requirements Analysis',
      description:
        'We analyze your technical stack, roadmap priorities, team culture, and collaboration cadence.',
    },
    {
      number: '2',
      title: 'Talent Matching',
      description:
        'We handpick top-fit engineers from our vetted collective tailored to your exact domain requirements.',
    },
    {
      number: '3',
      title: 'Quick Integration',
      description:
        'Your augmented engineers onboard into your repositories, standups, and tooling from day one.',
    },
    {
      number: '4',
      title: 'Ongoing Support',
      description:
        'Continuous performance alignment, sprint velocity tracking, and dedicated account oversight.',
    },
  ],
  ctaTitle: 'Ready to Scale Your Engineering Team?',
  ctaDescription:
    'Tell us the roles and skill sets you need, and we will match you with senior specialists within 48 hours.',
};

const StaffAugmentation: React.FC = () => {
  return <ServiceGoalDetailLayout config={staffAugmentationConfig} />;
};

export default StaffAugmentation;
