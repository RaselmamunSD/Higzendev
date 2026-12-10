import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQItem } from './SEO';

export const homeFaqs: FAQItem[] = [
  {
    question: 'What software engineering and AI services does HigzenDev provide?',
    answer:
      'HigzenDev builds custom web and mobile applications, enterprise AI and LLM agent pipelines, scalable cloud architectures (AWS, GCP, Azure), DevOps/SRE automation, and dedicated staff augmentation squads for global businesses.',
  },
  {
    question: 'How quickly can HigzenDev deliver a project estimate or onboard engineers?',
    answer:
      'We deliver detailed technical proposals and project cost estimates within 24 hours. For dedicated staff augmentation, vetted senior developers and cloud engineers can join your workflow within 48 hours.',
  },
  {
    question: 'Does HigzenDev build enterprise Generative AI, RAG, and LLM systems?',
    answer:
      'Yes. We architect production RAG knowledge bases, autonomous multi-agent workflows, vector search pipelines using Pinecone and pgvector, and MLOps infrastructure using Python, FastAPI, LangChain, PyTorch, and AWS SageMaker.',
  },
  {
    question: 'How does HigzenDev ensure security, compliance, and uptime SLA?',
    answer:
      'Every system is engineered with zero-trust authentication, encrypted data pipelines, FinTech PCI-DSS and Healthcare HIPAA architectural compliance, automated CI/CD testing, and a 99.9% uptime SLA backed by 24/7 SRE support.',
  },
  {
    question: 'What engagement models can clients choose at HigzenDev?',
    answer:
      'Clients can choose between Staff Augmentation to extend internal IT teams, Managed Applications for end-to-end full-cycle product delivery, or Professional Consulting for architecture audits and digital transformation.',
  },
];

interface FAQSectionProps {
  faqs?: FAQItem[];
  title?: string;
  subtitle?: string;
  bgClass?: string;
}

const FAQSection: React.FC<FAQSectionProps> = ({
  faqs = homeFaqs,
  title = 'Frequently Asked Questions',
  subtitle = 'Direct answers about our engineering velocity, AI systems, security standards, and engagement models.',
  bgClass = 'bg-background dark:bg-background',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`pt-6 pb-14 sm:pt-8 sm:pb-16 ${bgClass} border-y border-border/40 relative overflow-hidden transition-colors duration-200`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Quick Answers</span>
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
          >
            {title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-card dark:bg-slate-900/70 border border-border/80 dark:border-white/10 shadow-sm overflow-hidden transition-all duration-200 hover:border-primary/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-bold text-base sm:text-lg text-slate-900 dark:text-white hover:text-primary transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-answer-${idx}`}
                  hidden={!isOpen}
                  className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0"
                >
                  <p className="aeo-summary text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-border/50 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10 text-sm text-slate-600 dark:text-slate-400">
          Have a specific technical question?{' '}
          <Link to="/request-quote" className="text-primary font-semibold hover:underline inline-link">
            Request a free architecture review &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
