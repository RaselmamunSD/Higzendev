import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Calendar, User, Clock, Share2, Tag, BookOpen } from 'lucide-react';
import { allBlogPosts } from '../data/blogPosts';

const BlogPost = () => {
  const { blogId } = useParams();

  const detailedContentMap: Record<string, string> = {
    'ai-enterprise-software': `
      <p>Artificial Intelligence is revolutionizing the enterprise software landscape at an unprecedented pace. From automating routine tasks to providing intelligent insights, AI is becoming an integral part of modern business operations.</p>
      <h2>The Current State of AI in Enterprise</h2>
      <p>Today's enterprises are leveraging AI across customer service, data analysis, process automation, and predictive analytics. Integration of LLM and RAG architectures delivers measurable efficiency and decision-making gains.</p>
      <h2>Key Benefits of AI Integration</h2>
      <ul>
        <li>Automated decision making and autonomous multi-agent workflows</li>
        <li>Personalized enterprise search and customer experience</li>
        <li>Predictive maintenance, telemetry, and operational analytics</li>
        <li>Improved risk management and automated fraud detection</li>
      </ul>
      <h2>Looking Forward</h2>
      <p>With advancements in LLM reasoning, vector search, and cloud GPU orchestration, enterprise AI is rapidly moving from prototypes to mission-critical production infrastructure.</p>
    `,
    'secure-coding-practices': `
      <p>Security should be built into every layer of modern engineering. With evolving threat vectors, secure coding and zero-trust architecture are essential from day one.</p>
      <h2>Input Validation &amp; Parameterized Queries</h2>
      <p>Always validate and sanitize untrusted payloads using strict schemas, and rely on parameterized queries to eliminate injection vectors.</p>
      <h2>Authentication, Encryption &amp; Updates</h2>
      <ul>
        <li>Enforce short-lived tokens, MFA, and granular role-based access control</li>
        <li>Encrypt sensitive data both at rest and in transit with managed KMS keys</li>
        <li>Automate dependency audits and container vulnerability scanning in CI/CD</li>
      </ul>
    `,
  };

  const matchedSummary = allBlogPosts.find((p) => p.id === blogId) || allBlogPosts[0];

  const post = {
    id: matchedSummary.id,
    title: matchedSummary.title,
    excerpt: matchedSummary.excerpt,
    date: matchedSummary.date,
    author: matchedSummary.author || 'MD Rasel Mamun',
    readTime: matchedSummary.readTime,
    category: matchedSummary.category,
    image: matchedSummary.image,
    content:
      detailedContentMap[matchedSummary.id] ||
      `
        <p>${matchedSummary.excerpt}</p>
        <h2>Core Architectural Takeaways</h2>
        <p>At HigzenDev Technologies, our engineering teams apply these ${matchedSummary.category} practices across distributed cloud backends, high-concurrency enterprise web applications, and AI-powered platforms.</p>
        <ul>
          <li>Design modular, fault-tolerant systems built for horizontal scalability</li>
          <li>Automate testing, observability, and zero-downtime CI/CD deployments</li>
          <li>Maintain zero-trust security posture and strict SLA telemetry</li>
          <li>Align technical execution directly with measurable business ROI</li>
        </ul>
        <h2>Conclusion</h2>
        <p>Adopting proven ${matchedSummary.category} standards enables engineering organizations to ship faster, reduce operational overhead, and deliver resilient software experiences at global scale.</p>
      `,
  };

  const sameCategoryRelated = allBlogPosts.filter(
    (p) => p.category === post.category && p.id !== post.id
  );
  const otherRelated = allBlogPosts.filter(
    (p) => p.category !== post.category && p.id !== post.id
  );
  const relatedPosts = [...sameCategoryRelated, ...otherRelated].slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title={`${post.title} | HigzenDev Blog`}
        description={post.excerpt || `${post.title} — engineering insights and technical analysis from HigzenDev.`}
        canonical={`https://higzendev.com/blog/${blogId || ''}`}
        ogImage={post.image}
        ogType="article"
        articleData={{ datePublished: post.date, section: post.category }}
      />
      <Header />
      <main className="flex-grow">
        {/* Hero Header */}
        <section className="relative py-12 md:py-16 bg-gradient-to-b from-muted/30 to-background border-b border-border/40 overflow-hidden">
          {/* Background glow effects */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <Link 
              to="/blog" 
              className="inline-flex items-center px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-cyan-400 hover:border-primary/50 text-sm font-semibold shadow-sm transition-all mb-8 group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>
            
            <div className="max-w-4xl mx-auto">
              {/* Category Badge */}
              <div className="mb-5">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full border border-primary/25">
                  <Tag className="h-3.5 w-3.5" />
                  {post.category}
                </span>
              </div>
              
              {/* Title */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                {post.title}
              </h1>
              
              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-slate-600 dark:text-slate-300 mb-8 text-sm">
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border border-border/80 shadow-sm">
                  <User className="h-4 w-4 text-primary" />
                  <span className="font-medium">{post.author}</span>
                </div>
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border border-border/80 shadow-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border border-border/80 shadow-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{post.readTime}</span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <Button 
                  type="button"
                  size="sm"
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                  className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary hover:border-primary/50 rounded-xl shadow-sm"
                >
                  <Share2 className="h-4 w-4 mr-2 text-primary" />
                  Share Article
                </Button>
                <Button 
                  type="button"
                  size="sm"
                  className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary hover:border-primary/50 rounded-xl shadow-sm"
                >
                  <BookOpen className="h-4 w-4 mr-2 text-primary" />
                  Save for Later
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Article Cover Thumbnail */}
              <div className="mb-8 rounded-3xl overflow-hidden border border-border/80 dark:border-white/10 shadow-xl bg-muted aspect-video">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>

              {/* Content Card */}
              <div className="bg-card dark:bg-slate-900/70 backdrop-blur-sm rounded-3xl border border-border/80 dark:border-white/10 p-6 sm:p-8 md:p-12 shadow-lg">
                <div 
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </div>
              
              {/* Author Card */}
              <div className="mt-10 bg-card dark:bg-slate-900/70 rounded-2xl border border-border/80 dark:border-white/10 p-6 md:p-8 shadow-md">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Written by</p>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{post.author}</h3>
                    <p className="text-muted-foreground text-sm">Software Engineering &amp; AI Contributor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        <section className="py-16 bg-muted/30 dark:bg-muted/10 border-t border-border/40">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                  Related <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-500 to-blue-600">Articles</span>
                </h2>
                <p className="text-muted-foreground">Explore more engineering insights and architecture guides</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {relatedPosts.map((relatedPost) => {
                  const authorName = relatedPost.author || 'MD Rasel Mamun';
                  const authorInitials = authorName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2);
                  return (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.id}`}
                      className="group bg-card dark:bg-slate-900/75 rounded-2xl overflow-hidden border border-border/80 dark:border-white/10 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
                    >
                      <div>
                        {/* Real Cover Image */}
                        <div className="h-48 relative overflow-hidden bg-muted">
                          <img
                            src={relatedPost.image}
                            alt={relatedPost.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                          <div className="absolute top-3.5 left-3.5">
                            <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full shadow-md">
                              {relatedPost.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-6 pb-4">
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3 font-medium">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-primary" />
                              {relatedPost.date}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-primary" />
                              {relatedPost.readTime}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                            {relatedPost.title}
                          </h3>

                          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {relatedPost.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-5 pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 text-muted-foreground font-medium">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
                            {authorInitials}
                          </div>
                          <span>{authorName}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-primary font-semibold">
                          <span>Read</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
              
              <div className="text-center mt-12">
                <Link to="/blog">
                  <Button className="bg-gradient-to-r from-primary to-blue-600 hover:opacity-95 text-white px-8 py-6 rounded-xl font-semibold shadow-md shadow-primary/20">
                    View All Articles
                    <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      
      {/* Blog Content Styles */}
      <style>{`
        .blog-content {
          font-size: 1.125rem;
          line-height: 1.9;
          color: hsl(var(--muted-foreground));
        }
        
        .blog-content p {
          margin-bottom: 1.5rem;
        }
        
        .blog-content h2 {
          font-size: 1.75rem;
          font-weight: 700;
          color: hsl(var(--foreground));
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid hsl(var(--primary) / 0.3);
        }
        
        .blog-content h3 {
          font-size: 1.375rem;
          font-weight: 600;
          color: hsl(var(--foreground));
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        
        .blog-content ul, .blog-content ol {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
        }
        
        .blog-content li {
          margin-bottom: 0.75rem;
          position: relative;
          padding-left: 0.5rem;
        }
        
        .blog-content ul li::marker {
          color: hsl(var(--primary));
        }
        
        .blog-content ol li::marker {
          color: hsl(var(--primary));
          font-weight: 600;
        }
        
        .blog-content a {
          color: hsl(var(--primary));
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        
        .blog-content a:hover {
          color: hsl(var(--primary) / 0.8);
        }
        
        .blog-content blockquote {
          border-left: 4px solid hsl(var(--primary));
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
          color: hsl(var(--muted-foreground));
          background: hsl(var(--card) / 0.5);
          padding: 1rem 1.5rem;
          border-radius: 0.5rem;
        }
        
        .blog-content code {
          background: hsl(var(--card));
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.875em;
          color: hsl(var(--primary));
        }
        
        .blog-content pre {
          background: hsl(var(--card));
          padding: 1.5rem;
          border-radius: 0.75rem;
          overflow-x: auto;
          margin: 1.5rem 0;
          border: 1px solid hsl(var(--border));
        }
        
        .blog-content img {
          border-radius: 0.75rem;
          margin: 2rem 0;
        }
      `}</style>
    </div>
  );
};

export default BlogPost;
