import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, DollarSign, MapPin, Calendar, Mail } from 'lucide-react';
import { Button } from './ui/button';

const positions = [
  {
    id: 'senior-ai-engineer',
    title: 'Senior AI & LLM Engineer',
    department: 'Engineering',
    type: 'Full-time',
    location: 'Dhaka / Remote',
    experience: '4+ years',
    salary: '$120,000 - $175,000',
    description:
      'Design and deploy production RAG pipelines, autonomous multi-agent workflows, and LLM systems using Python, FastAPI, LangChain, and PyTorch.',
    openingDate: 'Open Now',
    closingDate: 'Rolling Review',
  },
  {
    id: 'senior-frontend-developer',
    title: 'Senior Frontend Architect (React / Next.js)',
    department: 'Engineering',
    type: 'Full-time',
    location: 'Remote Worldwide',
    experience: '4+ years',
    salary: '$110,000 - $155,000',
    description:
      'Craft high-performance, accessible enterprise web interfaces and design systems with React, Next.js, TypeScript, and Tailwind CSS.',
    openingDate: 'Open Now',
    closingDate: 'Rolling Review',
  },
  {
    id: 'product-designer',
    title: 'Senior Product & UI/UX Designer',
    department: 'Design',
    type: 'Full-time',
    location: 'Remote Worldwide',
    experience: '3+ years',
    salary: '$95,000 - $135,000',
    description:
      'Lead end-to-end UX research, Figma component systems, and sleek interactive user experiences for global SaaS and enterprise products.',
    openingDate: 'Open Now',
    closingDate: 'Rolling Review',
  },
  {
    id: 'backend-engineer',
    title: 'Backend & Distributed Systems Engineer',
    department: 'Engineering',
    type: 'Full-time',
    location: 'Dhaka / Remote',
    experience: '3+ years',
    salary: '$105,000 - $145,000',
    description:
      'Architect resilient microservices, GraphQL/REST APIs, and high-throughput data pipelines using Node.js, FastAPI, Go, and PostgreSQL.',
    openingDate: 'Open Now',
    closingDate: 'Rolling Review',
  },
  {
    id: 'data-scientist',
    title: 'Data & MLOps Engineer',
    department: 'Data & Analytics',
    type: 'Full-time',
    location: 'Remote Worldwide',
    experience: '4+ years',
    salary: '$120,000 - $165,000',
    description:
      'Build scalable feature stores, Databricks lakehouse pipelines, MLflow evaluation harnesses, and real-time analytics models.',
    openingDate: 'Open Now',
    closingDate: 'Rolling Review',
  },
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer (AWS / Kubernetes)',
    department: 'Cloud & DevOps',
    type: 'Full-time',
    location: 'Remote Worldwide',
    experience: '3+ years',
    salary: '$115,000 - $155,000',
    description:
      'Automate multi-region cloud infrastructure using Terraform, Docker, Kubernetes, GitHub Actions CI/CD, and zero-trust observability.',
    openingDate: 'Open Now',
    closingDate: 'Rolling Review',
  },
];

const departments = ['All', 'Engineering', 'Design', 'Data & Analytics', 'Cloud & DevOps'];

const OpenPositionsSection = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const filteredPositions =
    selectedDepartment === 'All'
      ? positions
      : positions.filter((p) => p.department === selectedDepartment);

  return (
    <section
      id="open-positions"
      className="py-20 bg-muted/30 dark:bg-muted/10 border-b border-border/40 scroll-mt-16 transition-colors duration-200"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">
            Join Our Collective
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white tracking-tight">
            Open{' '}
            <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Positions
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Find your next challenge and build mission-critical technology with HigzenDev.
          </p>
        </div>

        {/* Department Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {departments.map((dept) => {
            const isActive = selectedDepartment === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-md shadow-primary/20'
                    : 'bg-card dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border border-border/80 hover:border-primary/50 hover:text-primary'
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>

        <div className="space-y-5">
          {filteredPositions.map((position) => (
            <div
              key={position.id}
              className="bg-card dark:bg-slate-900/75 p-6 sm:p-8 rounded-2xl border border-border/80 dark:border-white/10 hover:border-primary/50 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="px-3 py-1 bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider rounded-full">
                      {position.department}
                    </span>
                    <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-full">
                      {position.type}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {position.title}
                  </h3>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 mb-4 text-slate-600 dark:text-slate-400 text-sm">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      <span>{position.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      <span>{position.experience}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="font-medium text-slate-800 dark:text-slate-200">{position.salary}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{position.openingDate} · {position.closingDate}</span>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                    {position.description}
                  </p>
                </div>

                <Link to={`/careers/${position.id}`} className="shrink-0">
                  <Button className="w-full lg:w-auto bg-gradient-to-r from-primary to-blue-600 hover:opacity-95 text-white font-semibold px-6 py-6 rounded-xl shadow-md shadow-primary/20 whitespace-nowrap group-hover:scale-[1.02] transition-all">
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Spontaneous Application Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-card dark:bg-slate-900/75 border border-border/80 dark:border-white/10 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Don&apos;t see the exact role you&apos;re looking for?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              We&apos;re always excited to meet exceptional engineers, AI researchers, and designers.
            </p>
          </div>
          <a
            href="mailto:contact@higzendev.com?subject=Career%20Inquiry%20-%20HigzenDev"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white hover:border-primary hover:text-primary font-semibold text-sm shadow-sm transition-all shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>Send General CV</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default OpenPositionsSection;
