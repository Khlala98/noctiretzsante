import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Clock, ArrowLeft, Phone } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd';
import { blogArticles } from '@/data/blog-articles';
import { siteConfig } from '@/data/site-config';

export function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.date,
      locale: 'fr_FR',
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    url: `${siteConfig.url}/blog/${article.slug}`,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    author: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  };

  const breadcrumbItems = [
    { name: 'Accueil', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: article.title, href: `/blog/${article.slug}` },
  ];

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <BreadcrumbJsonLd items={breadcrumbItems} />

      <article className="bg-bg-light min-h-screen">
        <div className="max-w-3xl mx-auto px-6 max-md:px-4 py-24 max-md:py-16">
          {/* Breadcrumb */}
          <nav aria-label="Fil d'Ariane" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-text-muted">
              <li>
                <a href="/" className="hover:text-teal transition-colors">
                  Accueil
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/blog" className="hover:text-teal transition-colors">
                  Blog
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-text-body font-medium truncate max-w-[200px]">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* Header */}
          <Badge className="mb-4">{article.category}</Badge>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-text-dark leading-tight mb-6">
            {article.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-text-muted mb-10 pb-10 border-b border-border">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{article.readingTime}</span>
            </div>
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none
              prose-headings:font-display prose-headings:text-text-dark
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-p:text-text-body prose-p:leading-relaxed
              prose-a:text-teal-dark prose-a:no-underline hover:prose-a:underline
              prose-strong:text-text-dark
              prose-li:text-text-body
              prose-ul:my-4 prose-li:my-1"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* CTA */}
          <div className="mt-16 p-8 bg-night rounded-2xl text-center">
            <h3 className="font-display text-xl font-bold text-text-white mb-3">
              Besoin de soins infirmiers de nuit ?
            </h3>
            <p className="text-text-light mb-6">
              Contactez Nocti Retz Santé — nous intervenons 7j/7 dans le Pays de
              Retz.
            </p>
            <Button variant="gold" size="lg" href={`tel:${siteConfig.phoneFull}`}>
              <Phone className="w-5 h-5" />
              Appeler le {siteConfig.phone}
            </Button>
          </div>

          {/* Back link */}
          <div className="mt-10">
            <a
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-teal-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour au blog
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
