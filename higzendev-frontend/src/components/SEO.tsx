import React, { useEffect } from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  author?: string;
  noIndex?: boolean;
  serviceType?: string;
  faqs?: FAQItem[];
  breadcrumbs?: BreadcrumbItem[];
  speakableSelectors?: string[];
  articleData?: {
    datePublished?: string;
    dateModified?: string;
    section?: string;
  };
  schema?: Record<string, any>;
}

const defaultDescription =
  'HigzenDev is a premier software engineering & AI development agency founded by MD Rasel Mamun. We build high-throughput distributed backends, autonomous AI pipelines, custom web apps, and enterprise cloud solutions.';
const defaultKeywords =
  'HigzenDev, MD Rasel Mamun, software development company, AI development agency, custom enterprise software, cloud architecture, Kubernetes, React, FastAPI, Python AI, DevOps, Bangladesh software company, Silicon Valley engineering';
const siteUrl = 'https://higzendev.com';
const defaultImage = `${siteUrl}/images/higzendev-share-banner.png`;

const segmentLabels: Record<string, string> = {
  about: 'About Us',
  story: 'Our Story',
  founder: 'Founder',
  team: 'Team',
  services: 'Services',
  products: 'Products',
  portfolio: 'Portfolio',
  industries: 'Industries',
  contact: 'Contact',
  careers: 'Careers',
  blog: 'Blog',
  'request-quote': 'Request Quote',
  'schedule-meeting': 'Schedule Meeting',
  'video-meeting': 'Video Meeting',
  'case-studies': 'Case Studies',
  'case-study-details': 'Case Study Details',
  'success-stories': 'Success Stories',
  'privacy-policy': 'Privacy Policy',
  'terms-conditions': 'Terms & Conditions',
  sitemap: 'Sitemap',
  'brand-promotion': 'Brand Promotion',
  'staff-augmentation': 'Staff Augmentation',
  'managed-applications': 'Managed Applications',
  'professional-services': 'Professional Services',
  'web-development': 'Web Development',
  'mobile-app-development': 'Mobile App Development',
  'ai-development': 'AI & LLM Development',
  'cloud-solutions': 'Cloud Solutions',
  devops: 'DevOps Engineering',
  sre: 'Site Reliability Engineering',
  'database-management': 'Database Management',
  'ui-ux-design': 'UI/UX Design',
  ecommerce: 'E-Commerce Solutions',
  'qa-testing': 'QA & Testing',
  'custom-cms': 'Custom CMS',
  'it-consulting': 'IT Consulting',
  'embedded-system-design': 'Embedded System Design',
};

const formatSegmentLabel = (segment: string): string => {
  if (segmentLabels[segment]) return segmentLabels[segment];
  return segment
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const SEO: React.FC<SEOProps> = ({
  title = 'HigzenDev | Enterprise Software Engineering & AI Solutions',
  description = defaultDescription,
  keywords = defaultKeywords,
  canonical,
  ogImage = defaultImage,
  ogType = 'website',
  author = 'MD Rasel Mamun, HigzenDev',
  noIndex = false,
  serviceType,
  faqs,
  breadcrumbs,
  speakableSelectors = ['h1', '.aeo-summary'],
  articleData,
  schema,
}) => {
  useEffect(() => {
    const fullTitle = title.includes('HigzenDev') ? title : `${title} | HigzenDev`;
    document.title = fullTitle;

    const setMeta = (nameAttr: 'name' | 'property', attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${nameAttr}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const setLink = (rel: string, href: string, extra?: Record<string, string>) => {
      const selector = extra?.hreflang
        ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
        : `link[rel="${rel}"]`;
      let link = document.querySelector(selector);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        if (extra) {
          Object.entries(extra).forEach(([k, v]) => link!.setAttribute(k, v));
        }
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    const rawPathname = window.location.pathname;
    const pathname = rawPathname === '/' ? '' : rawPathname;
    const resolvedCanonical = canonical
      ? canonical.startsWith('http')
        ? canonical
        : `${siteUrl}${canonical.startsWith('/') ? '' : '/'}${canonical}`
      : `${siteUrl}${pathname}`;
    const resolvedOgImage = ogImage.startsWith('http')
      ? ogImage
      : `${siteUrl}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;

    // 1. Base SEO Meta Tags
    setMeta('name', 'title', fullTitle);
    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords);
    setMeta('name', 'author', author);
    setMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    // 2. Canonical & Alternate Links
    setLink('canonical', resolvedCanonical);
    setLink('alternate', resolvedCanonical, { hreflang: 'x-default' });
    setLink('alternate', resolvedCanonical, { hreflang: 'en' });

    // 3. OpenGraph Tags
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', resolvedCanonical);
    setMeta('property', 'og:image', resolvedOgImage);
    setMeta('property', 'og:image:secure_url', resolvedOgImage);
    setMeta('property', 'og:image:alt', fullTitle);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:site_name', 'HigzenDev');
    setMeta('property', 'og:locale', 'en_US');

    // 4. Twitter / X Card Tags
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:domain', 'higzendev.com');
    setMeta('name', 'twitter:url', resolvedCanonical);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', resolvedOgImage);
    setMeta('name', 'twitter:image:alt', fullTitle);

    // 5. Build Structured Data @graph (Base SEO + AEO + GEO + AIO + SXO)
    const graphItems: Record<string, any>[] = [];

    // 5a. WebPage + Speakable (AEO Voice & AI Overview Optimization)
    graphItems.push({
      '@type': 'WebPage',
      '@id': `${resolvedCanonical}#webpage`,
      url: resolvedCanonical,
      name: fullTitle,
      description,
      isPartOf: { '@id': 'https://higzendev.com/#website' },
      about: { '@id': 'https://higzendev.com/#organization' },
      inLanguage: 'en-US',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: speakableSelectors,
      },
    });

    // 5b. BreadcrumbList (SXO Navigation + SERP Rich Result)
    const resolvedBreadcrumbs: BreadcrumbItem[] =
      breadcrumbs ||
      (() => {
        const segments = rawPathname.split('/').filter(Boolean);
        const list: BreadcrumbItem[] = [{ name: 'Home', url: `${siteUrl}/` }];
        let runningPath = '';
        segments.forEach((seg) => {
          runningPath += `/${seg}`;
          list.push({
            name: formatSegmentLabel(seg),
            url: `${siteUrl}${runningPath}`,
          });
        });
        return list;
      })();

    if (resolvedBreadcrumbs.length > 0 && !noIndex) {
      graphItems.push({
        '@type': 'BreadcrumbList',
        '@id': `${resolvedCanonical}#breadcrumb`,
        itemListElement: resolvedBreadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      });
    }

    // 5c. Service Schema (GEO / AIO Entity Graph)
    if (serviceType) {
      graphItems.push({
        '@type': 'Service',
        '@id': `${resolvedCanonical}#service`,
        name: serviceType,
        serviceType,
        description,
        url: resolvedCanonical,
        areaServed: 'Worldwide',
        provider: { '@id': 'https://higzendev.com/#organization' },
      });
    }

    // 5d. Article / BlogPosting Schema
    if (ogType === 'article' && articleData) {
      graphItems.push({
        '@type': 'BlogPosting',
        '@id': `${resolvedCanonical}#article`,
        headline: fullTitle,
        description,
        image: resolvedOgImage,
        url: resolvedCanonical,
        author: { '@type': 'Person', name: author },
        publisher: { '@id': 'https://higzendev.com/#organization' },
        datePublished: articleData.datePublished || '2026-10-01',
        dateModified: articleData.dateModified || '2026-12-06',
        articleSection: articleData.section || 'Software Engineering',
      });
    }

    // 5e. FAQPage Schema (AEO Direct Answers)
    if (faqs && faqs.length > 0) {
      graphItems.push({
        '@type': 'FAQPage',
        '@id': `${resolvedCanonical}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    // 5f. Custom Page Schema
    if (schema) {
      graphItems.push(schema);
    }

    let scriptSchema = document.querySelector('#page-schema-jsonld') as HTMLScriptElement;
    if (!scriptSchema) {
      scriptSchema = document.createElement('script');
      scriptSchema.id = 'page-schema-jsonld';
      scriptSchema.type = 'application/ld+json';
      document.head.appendChild(scriptSchema);
    }
    scriptSchema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphItems,
    });

    return () => {
      const existingSchema = document.querySelector('#page-schema-jsonld');
      if (existingSchema && existingSchema.parentNode) {
        existingSchema.parentNode.removeChild(existingSchema);
      }
    };
  }, [
    title,
    description,
    keywords,
    canonical,
    ogImage,
    ogType,
    author,
    noIndex,
    serviceType,
    faqs,
    breadcrumbs,
    speakableSelectors,
    articleData,
    schema,
  ]);

  return null;
};

export default SEO;
