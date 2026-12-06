
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ArrowRight, Calendar, Clock, Search, BookOpen, Sparkles, X } from 'lucide-react';

const allBlogPosts = [
  // AI & ML Category (6 posts)
  {
    id: 'ai-enterprise-software',
    title: 'The Future of AI in Enterprise Software',
    excerpt: 'Exploring how artificial intelligence is transforming business applications and workflows.',
    date: 'May 5, 2025',
    category: 'AI & ML',
    readTime: '5 min read',
    image: '/lovable-uploads/a364049e-ac00-4930-bd2f-53ac02e911d9.webp'
  },
  {
    id: 'machine-learning-trends',
    title: 'Machine Learning Trends in 2025',
    excerpt: 'Latest trends and innovations in machine learning that are shaping the future.',
    date: 'May 3, 2025',
    category: 'AI & ML',
    readTime: '6 min read',
    image: '/lovable-uploads/a0e619bc-b97f-4cfd-bef8-5fa4212e2be8.webp'
  },
  {
    id: 'neural-networks-explained',
    title: 'Neural Networks Explained Simply',
    excerpt: 'A beginner-friendly guide to understanding how neural networks work.',
    date: 'May 1, 2025',
    category: 'AI & ML',
    readTime: '8 min read',
    image: '/lovable-uploads/53486b42-3a97-4b33-9947-cc3dc4e85b5c.webp'
  },
  {
    id: 'ai-automation-business',
    title: 'AI Automation in Business Processes',
    excerpt: 'How AI is revolutionizing business automation and workflow optimization.',
    date: 'April 28, 2025',
    category: 'AI & ML',
    readTime: '7 min read',
    image: '/lovable-uploads/04bb71ef-9de4-4174-949b-c195f9072db7.webp'
  },
  {
    id: 'deep-learning-applications',
    title: 'Deep Learning Applications in Industry',
    excerpt: 'Real-world applications of deep learning across various industries.',
    date: 'April 25, 2025',
    category: 'AI & ML',
    readTime: '9 min read',
    image: '/lovable-uploads/1b4c9fe7-adc0-4f33-89aa-6204e7dc1622.webp'
  },
  {
    id: 'ai-ethics-considerations',
    title: 'AI Ethics and Responsible Development',
    excerpt: 'Important considerations for ethical AI development and deployment.',
    date: 'April 23, 2025',
    category: 'AI & ML',
    readTime: '6 min read',
    image: '/lovable-uploads/345bcc74-1822-47c9-a1ff-a8ae70f92542.webp'
  },
  
  // Security Category (6 posts)
  {
    id: 'secure-coding-practices',
    title: 'Secure Coding Practices Every Developer Should Know',
    excerpt: 'Best practices for writing secure code and protecting applications from common vulnerabilities.',
    date: 'April 22, 2025',
    category: 'Security',
    readTime: '7 min read',
    image: '/lovable-uploads/b44b4376-6a18-4433-9b0e-6719c11aa425.webp'
  },
  {
    id: 'cybersecurity-threats-2025',
    title: 'Top Cybersecurity Threats in 2025',
    excerpt: 'Understanding and preparing for the latest cybersecurity threats.',
    date: 'April 20, 2025',
    category: 'Security',
    readTime: '8 min read',
    image: '/lovable-uploads/4acf0bb3-60b8-4cf6-b59d-d2af4a64cb00.webp'
  },
  {
    id: 'api-security-best-practices',
    title: 'API Security Best Practices',
    excerpt: 'Essential security measures for protecting your APIs from attacks.',
    date: 'April 18, 2025',
    category: 'Security',
    readTime: '6 min read',
    image: '/lovable-uploads/54285353-c710-4552-b5a9-36c4ce0ed9b8.webp'
  },
  {
    id: 'zero-trust-architecture',
    title: 'Implementing Zero Trust Architecture',
    excerpt: 'A comprehensive guide to zero trust security model implementation.',
    date: 'April 15, 2025',
    category: 'Security',
    readTime: '10 min read',
    image: '/lovable-uploads/5c92dc4a-0075-470b-8d8c-73a6fde02be3.webp'
  },
  {
    id: 'data-encryption-strategies',
    title: 'Modern Data Encryption Strategies',
    excerpt: 'Advanced encryption techniques for protecting sensitive data.',
    date: 'April 12, 2025',
    category: 'Security',
    readTime: '7 min read',
    image: '/lovable-uploads/62f17d6a-05cb-40df-8227-75e88f970645.webp'
  },
  {
    id: 'security-incident-response',
    title: 'Security Incident Response Planning',
    excerpt: 'How to create and implement effective security incident response plans.',
    date: 'April 10, 2025',
    category: 'Security',
    readTime: '9 min read',
    image: '/lovable-uploads/7dee89d9-7ad3-4f44-8567-2fab5c93a862.webp'
  },

  // Cloud Category (6 posts)
  {
    id: 'cloud-migration-strategies',
    title: 'Cloud Migration Strategies for Legacy Systems',
    excerpt: 'How to successfully plan and execute a migration from on-premise to cloud infrastructure.',
    date: 'March 28, 2025',
    category: 'Cloud',
    readTime: '8 min read',
    image: '/lovable-uploads/64e0086b-d1a8-4fbe-9242-556584c00448.webp'
  },
  {
    id: 'serverless-architecture-guide',
    title: 'Complete Guide to Serverless Architecture',
    excerpt: 'Understanding serverless computing and its benefits for modern applications.',
    date: 'March 25, 2025',
    category: 'Cloud',
    readTime: '7 min read',
    image: '/lovable-uploads/ee4edf23-a52a-49aa-bee5-8e9610ca4992.webp'
  },
  {
    id: 'multi-cloud-strategies',
    title: 'Multi-Cloud Deployment Strategies',
    excerpt: 'Best practices for managing applications across multiple cloud providers.',
    date: 'March 22, 2025',
    category: 'Cloud',
    readTime: '9 min read',
    image: '/lovable-uploads/f1d2b0e1-1812-4659-9841-f6fd4f6a06a8.webp'
  },
  {
    id: 'cloud-cost-optimization',
    title: 'Cloud Cost Optimization Techniques',
    excerpt: 'Proven strategies to reduce cloud infrastructure costs without compromising performance.',
    date: 'March 20, 2025',
    category: 'Cloud',
    readTime: '6 min read',
    image: '/lovable-uploads/a364049e-ac00-4930-bd2f-53ac02e911d9.webp'
  },
  {
    id: 'kubernetes-deployment',
    title: 'Kubernetes Deployment Best Practices',
    excerpt: 'Essential practices for deploying and managing applications on Kubernetes.',
    date: 'March 18, 2025',
    category: 'Cloud',
    readTime: '10 min read',
    image: '/lovable-uploads/b44b4376-6a18-4433-9b0e-6719c11aa425.webp'
  },
  {
    id: 'cloud-native-development',
    title: 'Cloud-Native Development Principles',
    excerpt: 'Building applications designed specifically for cloud environments.',
    date: 'March 15, 2025',
    category: 'Cloud',
    readTime: '8 min read',
    image: '/lovable-uploads/e86d3e88-9e98-45c2-bae4-e324c827606f.webp'
  },

  // DevOps Category (6 posts)
  {
    id: 'devops-best-practices',
    title: 'DevOps Best Practices for Continuous Deployment',
    excerpt: 'A guide to implementing effective DevOps processes that enhance productivity.',
    date: 'March 15, 2025',
    category: 'DevOps',
    readTime: '6 min read',
    image: '/lovable-uploads/72ace780-45bd-4fc9-a7d4-43f9d6b33361.webp'
  },
  {
    id: 'ci-cd-pipeline-setup',
    title: 'Setting Up Robust CI/CD Pipelines',
    excerpt: 'Step-by-step guide to creating efficient continuous integration and deployment pipelines.',
    date: 'March 12, 2025',
    category: 'DevOps',
    readTime: '9 min read',
    image: '/lovable-uploads/954ddfc6-3ae2-41b6-9dd6-0f792497c6d0.webp'
  },
  {
    id: 'infrastructure-as-code',
    title: 'Infrastructure as Code with Terraform',
    excerpt: 'Managing infrastructure using code for better consistency and automation.',
    date: 'March 10, 2025',
    category: 'DevOps',
    readTime: '7 min read',
    image: '/lovable-uploads/a0e619bc-b97f-4cfd-bef8-5fa4212e2be8.webp'
  },
  {
    id: 'monitoring-observability',
    title: 'Monitoring and Observability in DevOps',
    excerpt: 'Implementing comprehensive monitoring solutions for production systems.',
    date: 'March 8, 2025',
    category: 'DevOps',
    readTime: '8 min read',
    image: '/lovable-uploads/53486b42-3a97-4b33-9947-cc3dc4e85b5c.webp'
  },
  {
    id: 'containerization-docker',
    title: 'Advanced Docker Containerization',
    excerpt: 'Mastering Docker for efficient application deployment and scaling.',
    date: 'March 5, 2025',
    category: 'DevOps',
    readTime: '6 min read',
    image: '/lovable-uploads/04bb71ef-9de4-4174-949b-c195f9072db7.webp'
  },
  {
    id: 'gitops-deployment',
    title: 'GitOps: Git-Driven Deployment Strategies',
    excerpt: 'Using Git workflows to manage and deploy infrastructure and applications.',
    date: 'March 3, 2025',
    category: 'DevOps',
    readTime: '7 min read',
    image: '/lovable-uploads/1b4c9fe7-adc0-4f33-89aa-6204e7dc1622.webp'
  },

  // Architecture Category (6 posts)
  {
    id: 'microservices-vs-monolithic',
    title: 'Microservices vs. Monolithic Architecture',
    excerpt: 'A detailed comparison of different architectural approaches for modern applications.',
    date: 'April 10, 2025',
    category: 'Architecture',
    readTime: '6 min read',
    image: '/lovable-uploads/e86d3e88-9e98-45c2-bae4-e324c827606f.webp'
  },
  {
    id: 'event-driven-architecture',
    title: 'Event-Driven Architecture Patterns',
    excerpt: 'Understanding and implementing event-driven systems for scalable applications.',
    date: 'April 8, 2025',
    category: 'Architecture',
    readTime: '8 min read',
    image: '/lovable-uploads/345bcc74-1822-47c9-a1ff-a8ae70f92542.webp'
  },
  {
    id: 'api-design-principles',
    title: 'RESTful API Design Principles',
    excerpt: 'Best practices for designing robust and scalable REST APIs.',
    date: 'April 5, 2025',
    category: 'Architecture',
    readTime: '7 min read',
    image: '/lovable-uploads/4acf0bb3-60b8-4cf6-b59d-d2af4a64cb00.webp'
  },
  {
    id: 'domain-driven-design',
    title: 'Domain-Driven Design in Practice',
    excerpt: 'Implementing DDD principles for better software architecture and team collaboration.',
    date: 'April 3, 2025',
    category: 'Architecture',
    readTime: '10 min read',
    image: '/lovable-uploads/54285353-c710-4552-b5a9-36c4ce0ed9b8.webp'
  },
  {
    id: 'scalable-system-design',
    title: 'Designing Scalable System Architectures',
    excerpt: 'Principles and patterns for building systems that scale efficiently.',
    date: 'April 1, 2025',
    category: 'Architecture',
    readTime: '9 min read',
    image: '/lovable-uploads/5c92dc4a-0075-470b-8d8c-73a6fde02be3.webp'
  },
  {
    id: 'database-architecture-patterns',
    title: 'Modern Database Architecture Patterns',
    excerpt: 'Exploring different database architectures for various application needs.',
    date: 'March 30, 2025',
    category: 'Architecture',
    readTime: '8 min read',
    image: '/lovable-uploads/62f17d6a-05cb-40df-8227-75e88f970645.webp'
  }
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const categories = ['All', 'AI & ML', 'Security', 'Cloud', 'DevOps', 'Architecture'];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allBlogPosts.length };
    allBlogPosts.forEach((post) => {
      counts[post.category] = (counts[post.category] || 0) + 1;
    });
    return counts;
  }, []);

  const matchingPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allBlogPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showFeaturedSpotlight = selectedCategory === 'All' && !searchQuery.trim() && allBlogPosts.length > 0;
  const featuredPost = showFeaturedSpotlight ? allBlogPosts[0] : null;
  const listPool = showFeaturedSpotlight ? matchingPosts.slice(1) : matchingPosts;
  const visiblePosts = showAll ? listPool : listPool.slice(0, 6);
  const hasMorePosts = listPool.length > visiblePosts.length;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <SEO
        title="Software Engineering, AI & Cloud Architecture Blog | HigzenDev"
        description="Read in-depth engineering articles, LLM implementation guides, cloud DevOps patterns, and industry insights from HigzenDev."
        canonical="https://higzendev.com/blog"
      />
      <Header />

      {/* Modern Editorial Hero Section */}
      <section className="relative pt-10 sm:pt-12 pb-10 sm:pb-12 overflow-hidden bg-gradient-to-b from-background via-muted/25 to-background dark:via-slate-950/50 border-b border-border/50">
        <div className="absolute -top-24 left-1/3 w-[500px] h-[260px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[360px] h-[220px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-widest mb-5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>HigzenDev Engineering Journal</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight leading-[1.12]">
              Blog &amp;{' '}
              <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Technical Articles
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Deep-dive engineering playbooks on Enterprise AI, Cloud Infrastructure, DevOps Automation, Security, and Scalable Architecture.
            </p>

            {/* Live Article Search Bar */}
            <div className="relative max-w-xl mx-auto mb-6">
              <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAll(false);
                }}
                placeholder="Search articles (e.g. AI, Kubernetes, Zero Trust, Microservices)..."
                aria-label="Search blog articles"
                className="pl-11 pr-10 h-12 rounded-xl bg-white dark:bg-slate-900 border-slate-300 dark:border-white/15 text-slate-900 dark:text-white shadow-sm focus-visible:ring-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors min-h-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {allBlogPosts.length} Deep-Dive Articles
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                Weekly Engineering Insights
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full" />
                Production Best Practices
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-grow bg-muted/20 dark:bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-8 sm:pb-16 max-w-7xl">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {categories.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAll(false);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-md shadow-primary/20'
                      : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-primary/50 hover:text-primary'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {categoryCounts[category] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Featured Spotlight Article */}
          {featuredPost && (
            <article className="mb-8 sm:mb-10 rounded-3xl overflow-hidden bg-card dark:bg-slate-900/80 border border-border/80 dark:border-white/10 shadow-lg hover:shadow-xl hover:border-primary/40 transition-all duration-300 group">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px] overflow-hidden bg-muted">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 text-amber-300 border border-amber-400/30 text-xs font-bold backdrop-blur-md">
                      <Sparkles className="w-3.5 h-3.5" />
                      Featured Article
                    </span>
                    <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full shadow-sm">
                      {featuredPost.category}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-4 font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        {featuredPost.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 group-hover:text-primary transition-colors leading-snug">
                      {featuredPost.title}
                    </h2>

                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={`/blog/${featuredPost.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:opacity-95 text-white font-semibold text-sm shadow-md shadow-primary/20 transition-all"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Articles Grid */}
          {visiblePosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {visiblePosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-card dark:bg-slate-900/75 border border-border/80 dark:border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden bg-muted">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full shadow-md">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 pb-4">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3 font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h2>

                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-border/50 mt-2">
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:text-blue-600 dark:hover:text-cyan-400 transition-colors text-sm"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-3xl bg-card border border-border/80 max-w-xl mx-auto">
              <p className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                No articles matched your search
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Try another keyword or reset category filters to browse all engineering articles.
              </p>
              <Button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="bg-primary text-white rounded-xl"
              >
                Reset Filters
              </Button>
            </div>
          )}

          {/* Load More Section */}
          {hasMorePosts && (
            <div className="mt-14 text-center">
              <Button
                type="button"
                size="lg"
                className="px-8 py-6 bg-gradient-to-r from-primary to-blue-600 hover:opacity-95 text-white font-semibold rounded-xl shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                onClick={() => setShowAll(true)}
              >
                Load More Articles ({listPool.length - visiblePosts.length} remaining)
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
