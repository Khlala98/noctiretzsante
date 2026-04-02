'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { blogArticles, categories } from '@/data/blog-articles';
import type { BlogArticle } from '@/types';

function BlogCard({ article }: { article: BlogArticle }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
    >
      {/* Gradient header */}
      <div className="h-3 bg-gradient-to-r from-teal to-primary" />

      <div className="p-6">
        <Badge className="mb-4">{article.category}</Badge>

        <h3 className="font-display text-lg font-semibold text-text-dark mb-3 leading-snug">
          <a
            href={`/blog/${article.slug}`}
            className="hover:text-teal-dark transition-colors duration-200"
            data-track={`blog_click_${article.slug}`}
          >
            {article.title}
          </a>
        </h3>

        <p className="text-sm text-text-body leading-relaxed mb-4 line-clamp-3">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Clock className="w-3.5 h-3.5" />
            <span>{article.readingTime}</span>
            <span className="mx-1">·</span>
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
          </div>
          <a
            href={`/blog/${article.slug}`}
            className="text-teal-dark text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            aria-label={`Lire l'article : ${article.title}`}
          >
            Lire
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function BlogList() {
  const [activeCategory, setActiveCategory] = useState<string>('Tous');

  const filteredArticles =
    activeCategory === 'Tous'
      ? blogArticles
      : blogArticles.filter((a) => a.category === activeCategory);

  const uniqueCategories = categories.filter((cat) =>
    blogArticles.some((a) => a.category === cat)
  );

  return (
    <div className="bg-bg-light min-h-screen">
      <div className="max-w-6xl mx-auto px-6 max-md:px-4 py-24 max-md:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-text-dark mb-4">
            Blog
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Guides pratiques, informations sur les soins de nuit à domicile et
            conseils pour les patients et les aidants.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['Tous', ...uniqueCategories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-teal text-night shadow-sm'
                  : 'bg-white text-text-body hover:bg-teal/10 border border-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <p className="text-center text-text-muted py-12">
            Aucun article dans cette catégorie.
          </p>
        )}
      </div>
    </div>
  );
}
