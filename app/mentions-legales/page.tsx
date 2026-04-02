import type { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: `Mentions légales du site ${siteConfig.name}.`,
};

const sections = [
  {
    title: 'Éditeur du site',
    content: `${siteConfig.name}\n[PLACEHOLDER : forme juridique]\n[PLACEHOLDER : SIRET]\n[PLACEHOLDER : adresse]\nTéléphone : ${siteConfig.phone}\nEmail : ${siteConfig.email}`,
  },
  {
    title: 'Directeur de la publication',
    content: '[PLACEHOLDER : nom du directeur de la publication]',
  },
  {
    title: 'Hébergeur',
    content: "[PLACEHOLDER : nom et adresse de l'hébergeur]",
  },
  {
    title: 'Professionnels de santé',
    content:
      "Infirmières diplômées d'État inscrites à l'Ordre National des Infirmiers.\n[PLACEHOLDER : numéros RPPS]",
  },
  {
    title: 'Propriété intellectuelle',
    content:
      "L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes) est la propriété exclusive de Nocti Retz Santé, sauf mention contraire. Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site est interdite sans autorisation écrite préalable.",
  },
  {
    title: 'Limitation de responsabilité',
    content:
      "Les informations présentes sur ce site sont fournies à titre indicatif et ne se substituent pas à un avis médical. En cas d'urgence, appelez le 15 (SAMU) ou le 112. Nocti Retz Santé ne saurait être tenu responsable de l'interprétation faite des informations publiées sur ce site.",
  },
  {
    title: 'Droit applicable',
    content:
      'Le présent site et les présentes mentions légales sont soumis au droit français. En cas de litige, les tribunaux de Nantes seront seuls compétents.',
  },
] as const;

export default function MentionsLegales() {
  return (
    <SectionWrapper id="mentions-legales" theme="light">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-text-dark mb-12">
        Mentions légales
      </h1>

      <div className="space-y-10 max-w-3xl">
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="font-display text-xl font-semibold text-text-dark mb-3">
              {section.title}
            </h2>
            <div className="text-text-body leading-relaxed whitespace-pre-line">
              {section.content}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
