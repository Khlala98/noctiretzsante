import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/data/site-config';
import { blogArticles } from '@/data/blog-articles';
import BlogList from '@/components/blog/BlogList';

export const metadata: Metadata = {
  title: 'Blog — Soins Infirmiers de Nuit, Conseils et Informations',
  description:
    'Guides pratiques, informations sur les soins de nuit à domicile et conseils pour les patients et les aidants.',
};

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `Blog — ${siteConfig.name}`,
  description:
    'Guides pratiques, informations sur les soins de nuit à domicile et conseils pour les patients et les aidants.',
  url: `${siteConfig.url}/blog`,
  publisher: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  blogPost: blogArticles.map((article) => ({
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    url: `${siteConfig.url}/blog/${article.slug}`,
  })),
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogJsonLd} />
      <BlogList />
    </>
  );
}
