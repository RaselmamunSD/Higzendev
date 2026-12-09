import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  ChevronRight,
  Building2,
  ArrowRight,
  TrendingUp,
  Quote,
  Calendar,
  FileText,
} from 'lucide-react';

interface CaseStudyItem {
  id: number;
  title: string;
  client: string;
  description: string;
  image: string;
  industry: string;
  impactMetric: string;
  technologies: string[];
  year: string;
  testimonial: string;
}

const caseStudies: CaseStudyItem[] = [
  {
    id: 1,
    title: 'Automation System for bKash',
    client: 'bKash Limited',
    description:
      'Developed a comprehensive automation system that streamlined high-volume payment processing and reduced transaction time by 60%.',
    image: '/lovable-uploads/1b4c9fe7-adc0-4f33-89aa-6204e7dc1622.webp',
    industry: 'FinTech',
    impactMetric: '60% Faster Transactions',
    technologies: ['Django', 'React', 'PostgreSQL'],
    year: '2023',
    testimonial:
      'HigzenDev delivered exceptional results. Their automation system transformed our payment processing capabilities.',
  },
  {
    id: 2,
    title: 'E-commerce Platform for Pathao',
    client: 'Pathao Ltd',
    description:
      'Built a robust e-commerce platform with real-time delivery tracking and an integrated payment gateway for a seamless merchant and buyer experience.',
    image: '/lovable-uploads/345bcc74-1822-47c9-a1ff-a8ae70f92542.webp',
    industry: 'E-commerce',
    impactMetric: '2M+ Monthly Users',
    technologies: ['React', 'Node.js', 'MongoDB'],
    year: '2023',
    testimonial:
      'Outstanding development team. They delivered a scalable solution that exceeded our expectations.',
  },
  {
    id: 3,
    title: 'Smart Analytics Dashboard',
    client: 'Grameenphone',
    description:
      'Created an intelligent analytics dashboard with real-time network telemetry visualization and predictive analytics capabilities.',
    image: '/lovable-uploads/4acf0bb3-60b8-4cf6-b59d-d2af4a64cb00.webp',
    industry: 'Telecommunications',
    impactMetric: '80% Faster Insights',
    technologies: ['Vue.js', 'Python', 'AWS'],
    year: '2024',
    testimonial:
      'The analytics dashboard provided invaluable insights that helped us make data-driven decisions.',
  },
  {
    id: 4,
    title: 'Healthcare Management System',
    client: 'Square Hospitals',
    description:
      'Developed a comprehensive healthcare management platform integrating electronic patient records, appointment scheduling, and automated billing.',
    image: '/images/blog/security-zero-trust.jpg',
    industry: 'Healthcare',
    impactMetric: '50% Shorter Wait Times',
    technologies: ['Angular', 'Spring Boot', 'MySQL'],
    year: '2023',
    testimonial:
      "HigzenDev's solution significantly improved our hospital operations and patient care quality.",
  },
  {
    id: 5,
    title: 'Digital Banking Solution',
    client: 'BRAC Bank',
    description:
      'Built a secure omnichannel digital banking platform featuring mobile app integration, instant transfers, and multi-layer security controls.',
    image: '/lovable-uploads/54285353-c710-4552-b5a9-36c4ce0ed9b8.webp',
    industry: 'Banking',
    impactMetric: '99.99% Platform Uptime',
    technologies: ['React Native', 'Laravel', 'Redis'],
    year: '2024',
    testimonial:
      'Professional team with excellent technical expertise. They delivered a world-class banking solution.',
  },
  {
    id: 6,
    title: 'Inventory Management System',
    client: 'ACI Limited',
    description:
      'Implemented an enterprise inventory and supply-chain platform with real-time warehouse tracking and automated reordering workflows.',
    image: '/lovable-uploads/5c92dc4a-0075-470b-8d8c-73a6fde02be3.webp',
    industry: 'Manufacturing',
    impactMetric: '40% Lower Supply Costs',
    technologies: ['PHP', 'MySQL', 'Bootstrap'],
    year: '2023',
    testimonial:
      'The inventory system revolutionized our supply chain management and reduced costs by 40%.',
  },
];

const CaseStudies = () => {
  const industries = [
    'All',
    'FinTech',
    'E-commerce',
    'Telecommunications',
    'Healthcare',
    'Banking',
    'Manufacturing',
  ];
  const [selectedIndustry, setSelectedIndustry] = React.useState('All');

  const industryCounts = React.useMemo(() => {
    const counts: Record<string, number> = { All: caseStudies.length };
    for (const study of caseStudies) {
      counts[study.industry] = (counts[study.industry] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredStudies =
    selectedIndustry === 'All'
      ? caseStudies
      : caseStudies.filter((study) => study.industry === selectedIndustry);

  const heroStats = [
    { value: '60%', label: 'Avg. Process Speedup' },
    { value: '99.9%', label: 'Production Uptime SLA' },
    { value: '6', label: 'Core Industries Served' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Enterprise Software Case Studies & Client Results"
        description="Explore HigzenDev case studies across FinTech, Banking, Healthcare, E-commerce, and Telecom. See how we reduced processing times by 60% and scaled systems to 2M+ users."
        canonical="https://higzendev.com/case-studies"
        keywords="HigzenDev case studies, software engineering portfolio, FinTech automation bKash, healthcare management software, digital banking case study"
      />
      <Header />

      <main className="flex-grow">
        {/* Clean, Compact Hero Section */}
        <section className="relative pt-6 pb-10 sm:pt-8 sm:pb-12 overflow-hidden bg-background">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.08),transparent_55%)] pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    asChild
                    className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
                  >
                    <Link to="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>
                  <ChevronRight className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-primary font-medium">
                    Case Studies
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-4">
                  Enterprise{' '}
                  <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Case Studies
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                  Real-world engineering outcomes from leading enterprises. Discover how our
                  architecture, automation, and product teams deliver measurable business impact.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 p-3.5 sm:p-4 shadow-sm"
                    >
                      <div className="text-xl sm:text-2xl font-bold text-primary mb-0.5">
                        {stat.value}
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Case Studies Grid Section */}
        <section className="py-10 sm:py-14 bg-muted/30 dark:bg-muted/10 border-y border-border/40">
          <div className="container mx-auto px-4">
            {/* Industry Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
              <div className="flex flex-wrap gap-2">
                {industries.map((industry) => {
                  const isActive = selectedIndustry === industry;
                  return (
                    <button
                      key={industry}
                      type="button"
                      onClick={() => setSelectedIndustry(industry)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-primary text-white shadow-sm shadow-primary/25'
                          : 'bg-white dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border border-slate-200/90 dark:border-slate-800 hover:border-primary/40 hover:text-primary'
                      }`}
                    >
                      <span>{industry}</span>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {industryCounts[industry] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-sm text-slate-600 dark:text-slate-400 shrink-0">
                Showing{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {filteredStudies.length}
                </span>{' '}
                {filteredStudies.length === 1 ? 'case study' : 'case studies'}
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredStudies.map((study) => (
                <article
                  key={study.id}
                  className="group rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800 hover:border-primary/40 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {/* Cover Image */}
                  <Link
                    to={`/case-studies/${study.id}`}
                    className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 block"
                  >
                    <img
                      src={study.image}
                      alt={study.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/75 text-white backdrop-blur-md border border-white/15">
                        {study.industry}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-slate-100 backdrop-blur-md">
                        {study.year}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-primary text-white shadow-sm">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {study.impactMetric}
                      </span>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{study.client}</span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors mb-2.5 leading-snug">
                      <Link to={`/case-studies/${study.id}`}>{study.title}</Link>
                    </h2>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {study.description}
                    </p>

                    {/* Testimonial Snippet */}
                    <div className="mb-5 pl-3 border-l-2 border-primary/50 text-xs italic text-slate-600 dark:text-slate-400 leading-relaxed flex gap-2">
                      <Quote className="w-3.5 h-3.5 text-primary/70 shrink-0 mt-0.5" />
                      <span>&ldquo;{study.testimonial}&rdquo;</span>
                    </div>

                    {/* Tech Stack + CTA pinned to bottom */}
                    <div className="mt-auto space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {study.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/case-studies/${study.id}`}
                        className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white text-sm font-semibold shadow-sm shadow-primary/20 transition-all duration-200"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clean CTA Section */}
        <section className="py-12 sm:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-slate-50 via-white to-primary/5 dark:from-slate-900/80 dark:via-slate-900/60 dark:to-primary/10 p-8 sm:p-12 shadow-sm">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Ready to Build Your{' '}
                  <span className="text-primary">Success Story?</span>
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-7 leading-relaxed">
                  Let&apos;s discuss your architecture, timeline, and business goals. Our senior
                  engineers will help you ship reliable software built to scale.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <Link
                    to="/schedule-meeting"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white font-semibold shadow-md shadow-primary/20 transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Meeting</span>
                  </Link>
                  <Link
                    to="/request-quote"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-primary hover:text-primary font-semibold transition-all"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Request a Quote</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;
