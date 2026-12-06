
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ArrowRight, Calendar, Clock, Search, BookOpen, Sparkles, X } from 'lucide-react';
import { allBlogPosts } from '../data/blogPosts';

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
