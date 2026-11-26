import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  BookOpen,
  Award,
  Star,
  Code2,
  FlaskConical,
  CheckCircle,
  Trophy,
  Lightbulb,
} from 'lucide-react';

interface EducationItem {
  year: string;
  period: string;
  degree: string;
  institution: string;
  institutionShort?: string;
  institutionLogo?: string;
  location: string;
  icon: React.ElementType;
  color: string;
  borderColor: string;
  description: string;
  highlights: string[];
  badge?: string;
}

const educationData: EducationItem[] = [
  {
    year: '2022 – 2026',
    period: 'Undergraduate Study',
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'Bangladesh University of Business and Technology',
    institutionShort: 'BUBT',
    institutionLogo: '/images/bubt-logo.png',
    location: 'Dhaka, Bangladesh',
    icon: Code2,
    color: 'from-purple-500 to-indigo-600',
    borderColor: 'hover:border-purple-400/60',
    description:
      'Pursuing B.Sc. in CSE at BUBT, diving deep into software engineering, data structures, algorithms, operating systems, networking, and database management. Actively building enterprise-level projects alongside academic excellence.',
    highlights: [
      'CSE — Software Engineering',
      'Enterprise Project Development',
      'Full-Stack & Cloud Technologies',
    ],
    badge: 'B.Sc.',
  },
  {
    year: '2010 – 2012',
    period: 'Higher Secondary',
    degree: 'Science Group — HSC (GPA 4.80)',
    institution: 'Govt. College',
    location: 'Bangladesh',
    icon: FlaskConical,
    color: 'from-teal-500 to-emerald-600',
    borderColor: 'hover:border-teal-400/60',
    description:
      'Pursued Higher Secondary Certificate in Science, with deep focus on applied mathematics and computer science concepts. Developed early passion for programming and logical problem-solving.',
    highlights: ['GPA: 4.80 / 5.00', 'Advanced Mathematics', 'Computer Science Elective'],
    badge: 'HSC',
  },
  {
    year: '2008 – 2010',
    period: 'Secondary Education',
    degree: 'Science Group — SSC (GPA 5.00)',
    institution: 'Govt. High School',
    location: 'Bangladesh',
    icon: BookOpen,
    color: 'from-sky-500 to-blue-600',
    borderColor: 'hover:border-sky-400/60',
    description:
      'Completed Secondary School Certificate in the Science stream with perfect GPA, building a rock-solid foundation in Mathematics, Physics, Chemistry, and Biology.',
    highlights: ['GPA: 5.00 / 5.00', 'Science Stream', 'Distinction in Mathematics & Physics'],
    badge: 'SSC',
  },
  {
    year: '2017 – 2019',
    period: 'Self-Directed Mastery',
    degree: 'Advanced Full-Stack & Cloud Certifications',
    institution: 'Google, AWS, Meta & Coursera',
    location: 'Remote / Global',
    icon: Award,
    color: 'from-amber-500 to-orange-500',
    borderColor: 'hover:border-amber-400/60',
    description:
      'Completed 20+ internationally recognized professional certifications across cloud architecture, full-stack engineering, AI/ML fundamentals, and DevOps automation. Practical hands-on projects on real enterprise environments.',
    highlights: [
      'AWS Certified Solutions Architect',
      'Google Professional Cloud Developer',
      'Meta Front-End Developer Certificate',
    ],
    badge: 'CERT',
  },
  {
    year: '2020 – Present',
    period: 'Continuous Innovation',
    degree: 'Applied AI, ML & Enterprise Architecture',
    institution: 'HigzenDev Innovation Lab',
    location: 'Global',
    icon: Lightbulb,
    color: 'from-primary to-cyan-500',
    borderColor: 'hover:border-primary/60',
    description:
      'Engaged in continuous deep learning across generative AI, LLM fine-tuning, Kubernetes orchestration, quantum-resistant security protocols, and enterprise digital transformation consulting.',
    highlights: [
      'LLM & Autonomous Agent Architecture',
      'Enterprise Cloud-Native Design Patterns',
      'Keynote Speaker at Tech Summits',
    ],
    badge: 'LIVE',
  },
];

const FounderEducation: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/8 rounded-full blur-[160px] pointer-events-none" />

      {/* Grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest mb-5">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Excellence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Education &amp;{' '}
            <span className="bg-gradient-to-r from-primary via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Academic Journey
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            A foundation of academic excellence, continuous self-improvement, and world-class
            certifications — the bedrock of HigzenDev's engineering culture.
          </p>

          {/* Decorative stars */}
          <div className="flex items-center justify-center gap-1.5 mt-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
            ))}
            <span className="ml-2 text-sm text-muted-foreground font-medium">Academic Excellence</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">

          {/* Central glowing vertical track */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-sky-500 via-primary to-purple-600 -translate-x-1/2 opacity-25 pointer-events-none" />

          <div className="space-y-12 sm:space-y-16">
            {educationData.map((item, index) => {
              const IconComponent = item.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } gap-8 md:gap-0`}
                >

                  {/* Central Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                    <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${item.color} p-0.5 shadow-lg shadow-primary/20`}>
                      <div className="w-full h-full bg-card rounded-[14px] flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className={`group p-6 sm:p-7 rounded-3xl bg-card/80 border border-border/80 ${item.borderColor} backdrop-blur-xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:scale-[1.01]`}>

                      {/* Top Badges */}
                      <div className={`flex items-center gap-3 mb-3 flex-wrap ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${item.color}`}>
                          {item.year}
                        </span>
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                          {item.period}
                        </span>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-[10px] font-black tracking-widest">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {/* Degree Title */}
                      <h3 className="text-lg sm:text-xl font-extrabold text-foreground group-hover:text-primary transition-colors leading-snug">
                        {item.degree}
                      </h3>

                      {/* Institution & Location */}
                      <div className={`flex items-center gap-2 mt-1.5 flex-wrap ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                        {item.institutionLogo ? (
                          <img
                            src={item.institutionLogo}
                            alt={item.institutionShort ?? item.institution}
                            className="w-6 h-6 object-contain rounded shrink-0"
                          />
                        ) : (
                          <Trophy className="w-3.5 h-3.5 text-primary shrink-0" />
                        )}
                        <p className="text-sm font-semibold text-primary/90">
                          {item.institution}
                          {item.institutionShort && (
                            <span className="ml-1.5 px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-black tracking-wider">
                              {item.institutionShort}
                            </span>
                          )}
                        </p>
                        <span className="text-xs text-muted-foreground">· {item.location}</span>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground text-sm leading-relaxed mt-3">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className={`mt-4 pt-4 border-t border-border/60 flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                        {item.highlights.map((highlight, hIdx) => (
                          <div
                            key={hIdx}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted/60 text-xs text-foreground/90 font-medium"
                          >
                            <CheckCircle className="w-3 h-3 text-primary shrink-0" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* Empty balance side */}
                  <div className="hidden md:block md:w-1/2" />

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { label: 'Years of Learning', value: '15+', icon: BookOpen },
            { label: 'Certifications', value: '20+', icon: Award },
            { label: 'Academic GPA', value: '5.00', icon: Star },
            { label: 'Tech Domains', value: '8+', icon: Code2 },
          ].map((stat, i) => {
            const StatIcon = stat.icon;
            return (
              <div
                key={i}
                className="p-4 rounded-2xl bg-card/80 border border-border/80 text-center backdrop-blur-md shadow-md hover:border-primary/40 transition-all group"
              >
                <StatIcon className="w-5 h-5 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-2xl font-extrabold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default FounderEducation;
