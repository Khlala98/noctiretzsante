import type { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';

export const metadata: Metadata = {
  title: 'Plan du site',
  description: 'Plan du site Nocti Retz Santé — toutes les pages accessibles.',
};

const sitemapSections = [
  {
    title: 'Pages principales',
    links: [
      { label: 'Accueil', href: '/' },
      { label: 'Nos soins', href: '/#soins' },
      { label: 'Comment ça marche', href: '/#how-it-works' },
      { label: "Zone d'intervention", href: '/#zone' },
      { label: 'Notre équipe', href: '/#team' },
      { label: 'Témoignages', href: '/#testimonials' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Informations',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Soins infirmiers de nuit', href: '/soins-infirmiers-nuit' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: 'Mentions légales', href: '/mentions-legales' },
      { label: 'Politique de confidentialité', href: '/politique-confidentialite' },
      { label: 'Plan du site', href: '/plan-du-site' },
    ],
  },
] as const;

export default function PlanDuSite() {
  return (
    <SectionWrapper id="plan-du-site" theme="light">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-text-dark mb-12">
        Plan du site
      </h1>

      <div className="grid md:grid-cols-3 gap-12 max-w-4xl">
        {sitemapSections.map((section) => (
          <div key={section.title}>
            <h2 className="font-display text-lg font-semibold text-text-dark mb-4">
              {section.title}
            </h2>
            <ul className="space-y-3" role="list">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-body hover:text-teal transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
