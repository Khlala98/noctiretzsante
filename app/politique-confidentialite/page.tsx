import type { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: `Politique de confidentialité et protection des données personnelles — ${siteConfig.name}.`,
};

const sections = [
  {
    title: 'Responsable du traitement',
    content: `${siteConfig.name}\n[PLACEHOLDER : adresse]\nEmail : ${siteConfig.email}`,
  },
  {
    title: 'Données collectées',
    content:
      'Via le formulaire de contact : nom, téléphone, email, commune de résidence, type de demande, message libre. Aucune donnée de santé n\'est collectée via le formulaire.',
  },
  {
    title: 'Finalité du traitement',
    content:
      'Les données collectées sont utilisées pour le traitement de votre demande de prise en charge ou de renseignement, et le suivi de la relation patient/professionnel.',
  },
  {
    title: 'Base légale',
    content:
      'Le traitement repose sur votre consentement (envoi du formulaire), l\'intérêt légitime (gestion de la relation de soins), et les obligations légales liées à l\'exercice des professions de santé.',
  },
  {
    title: 'Durée de conservation',
    content:
      'Les données issues du formulaire de contact sont conservées 3 ans après le dernier contact. Les données de santé recueillies dans le cadre des soins sont conservées conformément aux obligations du code de la santé publique.',
  },
  {
    title: 'Droits des personnes',
    content: `Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression, de portabilité et d'opposition sur vos données personnelles. Pour exercer ces droits, contactez-nous à : ${siteConfig.email}`,
  },
  {
    title: 'Données de santé',
    content:
      'Les données médicales recueillies dans le cadre des soins infirmiers sont couvertes par le secret professionnel et conservées conformément au code de la santé publique. Elles ne sont en aucun cas collectées via ce site internet.',
  },
  {
    title: 'Cookies',
    content:
      'Ce site peut utiliser des cookies techniques nécessaires au bon fonctionnement du site. Vous pouvez gérer vos préférences via le bandeau de consentement affiché lors de votre première visite.',
  },
  {
    title: 'Transferts hors UE',
    content: 'Aucun transfert de données hors de l\'Union européenne n\'est effectué.',
  },
  {
    title: 'Contact DPO',
    content: `Pour toute question relative à la protection de vos données : ${siteConfig.email}`,
  },
] as const;

export default function PolitiqueConfidentialite() {
  return (
    <SectionWrapper id="politique-confidentialite" theme="light">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-text-dark mb-12">
        Politique de confidentialité
      </h1>

      <div className="space-y-10 max-w-3xl">
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="font-display text-xl font-semibold text-text-dark mb-3">
              {section.title}
            </h2>
            <p className="text-text-body leading-relaxed whitespace-pre-line">
              {section.content}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
