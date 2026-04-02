import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://noctiretzsante.fr';

  const routes = [
    '',
    '/blog',
    '/soins-infirmiers-nuit',
    '/mentions-legales',
    '/politique-confidentialite',
    '/plan-du-site',
  ];

  const blogSlugs = [
    'soins-infirmiers-nuit-domicile-quand',
    'soins-palliatifs-domicile-nuit',
    'aidants-familiaux-epuisement-nuit',
    'diabete-insuline-soins-nuit',
    'perfusions-domicile-nuit',
    'deroulement-nuit-infirmiere-domicile',
  ];

  return [
    ...routes.map((r) => ({
      url: `${baseUrl}${r}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: r === '' ? 1 : 0.8,
    })),
    ...blogSlugs.map((s) => ({
      url: `${baseUrl}/blog/${s}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
