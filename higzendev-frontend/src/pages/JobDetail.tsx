import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { ArrowLeft, Briefcase, Clock, DollarSign, MapPin } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { submitFormToEmail } from '../lib/formSubmission';

const JobDetail = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedIn: '',
    portfolio: '',
    coverLetter: '',
    resume: null as File | null
  });

  const jobs: Record<string, any> = {
    "senior-ai-engineer": {
      title: "Senior AI & LLM Engineer",
      department: "Engineering",
      type: "Full-time",
      location: "Dhaka / Remote",
      experience: "4+ years",
      salary: "$120,000 - $175,000",
      description: "Design and deploy production RAG pipelines, autonomous multi-agent workflows, and LLM systems for enterprise clients.",
      responsibilities: [
        "Architect and optimize LLM agent pipelines, vector search, and fine-tuned models",
        "Integrate AI workflows reliably into FastAPI and Node.js backend services",
        "Implement evaluation benchmarks, latency optimization, and safety guardrails",
        "Collaborate with cross-functional squads on cutting-edge AI deliverables"
      ],
      requirements: [
        "Bachelor's or Master's in Computer Science, AI, or equivalent practical mastery",
        "4+ years of production Python, LangChain, PyTorch, or TensorFlow experience",
        "Hands-on expertise with vector databases (Pinecone, pgvector) and cloud GPUs",
        "Strong system design and MLOps deployment fundamentals"
      ]
    },
    "senior-frontend-developer": {
      title: "Senior Frontend Architect (React / Next.js)",
      department: "Engineering",
      type: "Full-time",
      location: "Remote Worldwide",
      experience: "4+ years",
      salary: "$110,000 - $155,000",
      description: "Craft high-performance, accessible enterprise web applications and scalable design systems with React and Next.js.",
      responsibilities: [
        "Develop responsive enterprise interfaces using React, Next.js, and TypeScript",
        "Architect reusable component libraries and accessible WCAG-compliant UI systems",
        "Optimize Core Web Vitals, bundle sizes, and client-side state orchestration",
        "Partner closely with UI/UX designers and distributed backend engineers"
      ],
      requirements: [
        "4+ years of production experience with React, Next.js, and TypeScript",
        "Deep mastery of Tailwind CSS, modern state management, and web performance",
        "Strong grasp of accessibility (ARIA), testing, and responsive architecture",
        "Portfolio or GitHub demonstrating high-craft production web interfaces"
      ]
    },
    "product-designer": {
      title: "Senior Product & UI/UX Designer",
      department: "Design",
      type: "Full-time",
      location: "Remote Worldwide",
      experience: "3+ years",
      salary: "$95,000 - $135,000",
      description: "Lead end-to-end UX research, Figma design systems, and crisp product experiences for global SaaS and mobile platforms.",
      responsibilities: [
        "Create intuitive user flows, wireframes, and polished UI for web and mobile apps",
        "Conduct user research, heuristic audits, and interactive prototype validation",
        "Maintain scalable Figma design tokens and hand off crisp specs to engineering",
        "Collaborate directly with founders and product managers on client roadmaps"
      ],
      requirements: [
        "3+ years of product design experience across B2B SaaS or consumer apps",
        "Strong portfolio showcasing user-centered UX thinking and visual craft",
        "Expert proficiency in Figma, component tokens, and responsive design systems",
        "Understanding of accessibility standards and frontend implementation constraints"
      ]
    },
    "backend-engineer": {
      title: "Backend & Distributed Systems Engineer",
      department: "Engineering",
      type: "Full-time",
      location: "Dhaka / Remote",
      experience: "3+ years",
      salary: "$105,000 - $145,000",
      description: "Architect resilient microservices, GraphQL/REST APIs, and high-throughput backends using Node.js, FastAPI, Go, and PostgreSQL.",
      responsibilities: [
        "Design and implement fault-tolerant RESTful APIs and distributed services",
        "Ensure enterprise security, authentication, and FinTech/HIPAA data compliance",
        "Optimize complex PostgreSQL/MongoDB/Redis queries and caching layers",
        "Write clean, well-tested, maintainable code with automated CI/CD coverage"
      ],
      requirements: [
        "3+ years of production backend engineering experience",
        "Strong proficiency in Python (FastAPI/Django), Node.js, or Go",
        "Deep familiarity with PostgreSQL, Redis, Docker, and cloud messaging",
        "Experience designing secure, horizontally scalable architectures"
      ]
    },
    "data-scientist": {
      title: "Data & MLOps Engineer",
      department: "Data & Analytics",
      type: "Full-time",
      location: "Remote Worldwide",
      experience: "4+ years",
      salary: "$120,000 - $165,000",
      description: "Build scalable feature stores, Databricks lakehouse pipelines, MLflow evaluation harnesses, and real-time analytics models.",
      responsibilities: [
        "Build predictive ML models and streaming analytics pipelines for client platforms",
        "Design reliable ETL/ELT workflows across Databricks, Spark, and cloud warehouses",
        "Automate model training, experiment tracking with MLflow, and drift monitoring",
        "Translate complex data trends into clear executive dashboards and insights"
      ],
      requirements: [
        "Bachelor's or Master's in Data Science, Computer Science, or Statistics",
        "4+ years of production experience in data engineering and applied ML",
        "Strong fluency in Python, SQL, PySpark, and cloud data platforms",
        "Experience deploying and monitoring ML models in production environments"
      ]
    },
    "cloud-devops-engineer": {
      title: "Cloud & DevOps Engineer (AWS / Kubernetes)",
      department: "Cloud & DevOps",
      type: "Full-time",
      location: "Remote Worldwide",
      experience: "3+ years",
      salary: "$115,000 - $155,000",
      description: "Automate multi-region cloud infrastructure using Terraform, Docker, Kubernetes, GitHub Actions CI/CD, and zero-trust observability.",
      responsibilities: [
        "Manage production Kubernetes clusters and Infrastructure-as-Code with Terraform",
        "Build zero-downtime CI/CD pipelines with automated security scanning",
        "Implement Prometheus/Grafana observability, alerting, and 99.9%+ SLO reliability",
        "Lead cloud cost optimization and disaster recovery automation across AWS/GCP"
      ],
      requirements: [
        "3+ years of DevOps, SRE, or cloud infrastructure engineering experience",
        "Hands-on expertise with AWS/GCP/Azure, Terraform, Docker, and Kubernetes",
        "Strong Linux networking, IAM security, and CI/CD scripting knowledge",
        "Relevant cloud certifications (AWS Solutions Architect / CKA) are a plus"
      ]
    }
  };

  const job = jobs[jobId || ''];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, resume: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.resume && formData.resume.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please upload a Resume/CV smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await submitFormToEmail({
        subject: `Job Application: ${job?.title || jobId || 'Role'} — ${formData.fullName}`,
        formSource: 'Career Job Detail Application Form',
        replyTo: formData.email,
        attachment: formData.resume,
        fields: {
          position: job?.title || jobId,
          department: job?.department,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          linkedIn: formData.linkedIn,
          portfolio: formData.portfolio,
          coverLetter: formData.coverLetter,
        },
      });

      toast({
        title: "Application Submitted!",
        description: "We'll review your application and get back to you soon.",
      });
      navigate('/careers');
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: error instanceof Error ? error.message : "Could not submit application. Please try again or email contact@higzendev.com.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SEO title="Job Not Found | HigzenDev Careers" noIndex />
        <Header />
        <main className="flex-grow py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold mb-4 text-foreground">Job Not Found</h1>
            <Link
              to="/careers#open-positions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-cyan-400 hover:border-primary/50 text-sm font-semibold shadow-sm transition-all duration-200 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Careers</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title={`${job.title} — Careers at HigzenDev`}
        description={`Apply for ${job.title} (${job.department}) at HigzenDev Technologies. Join our global software and AI engineering team.`}
        canonical={`https://higzendev.com/careers/${jobId || ''}`}
      />
      <Header />
      <main className="flex-grow pt-6 pb-16 sm:pt-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-6">
            <Link
              to="/careers#open-positions"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-cyan-400 hover:border-primary/50 text-sm font-semibold shadow-sm transition-all duration-200 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Careers</span>
            </Link>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-lg border border-border mb-8">
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="px-4 py-1.5 bg-primary/10 border border-primary/25 text-primary text-sm font-semibold rounded-full">
                {job.department}
              </span>
              <span className="px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-sm font-semibold rounded-full">
                {job.type}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              {job.title}
            </h1>

            <div className="flex flex-wrap gap-6 mb-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{job.experience}</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                <span>{job.salary}</span>
              </div>
            </div>

            <p className="text-lg text-foreground mb-8">{job.description}</p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Key Responsibilities:</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item: string, index: number) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Requirements:</h2>
                <ul className="space-y-3">
                  {job.requirements.map((item: string, index: number) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {!showForm && (
              <Button 
                onClick={() => setShowForm(true)}
                className="w-full md:w-auto glow-effect"
                size="lg"
              >
                Apply Now
              </Button>
            )}
          </div>

          {showForm && (
            <div className="bg-card p-8 md:p-12 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Application Form</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">Full Name *</label>
                    <Input 
                      required
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">Email *</label>
                    <Input 
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">Phone</label>
                    <Input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">LinkedIn Profile</label>
                    <Input 
                      value={formData.linkedIn}
                      onChange={(e) => handleInputChange('linkedIn', e.target.value)}
                      placeholder="linkedin.com/in/johndoe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Portfolio / Website</label>
                  <Input 
                    value={formData.portfolio}
                    onChange={(e) => handleInputChange('portfolio', e.target.value)}
                    placeholder="https://johndoe.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Cover Letter *</label>
                  <Textarea 
                    required
                    value={formData.coverLetter}
                    onChange={(e) => handleInputChange('coverLetter', e.target.value)}
                    placeholder="Tell us why you're interested in this position..."
                    rows={6}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Resume / CV *</label>
                  <Input 
                    type="file"
                    required
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                  />
                  <p className="text-xs text-muted-foreground mt-2">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
                </div>

                <div className="flex gap-4">
                  <Button type="submit" disabled={isSubmitting} className="glow-effect" size="lg">
                    {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowForm(false)}
                    size="lg"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default JobDetail;
