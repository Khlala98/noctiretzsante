import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd';
import { siteConfig } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Soins Infirmiers à Domicile de Nuit : Guide Complet | Pays de Retz',
  description:
    "Tout savoir sur les soins infirmiers de nuit à domicile : qui peut en bénéficier, quels soins, quelle prise en charge, comment faire appel à une IDEL de nuit dans le Pays de Retz.",
  keywords: [
    'soins infirmiers nuit domicile',
    'IDEL nuit',
    'infirmière nuit Pays de Retz',
    'perfusion nuit domicile',
    'soins palliatifs nuit',
    'aide coucher infirmière',
  ],
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Soins Infirmiers à Domicile de Nuit : Guide Complet',
  description: (metadata.description as string),
  url: `${siteConfig.url}/soins-infirmiers-nuit`,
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
  { name: 'Soins infirmiers de nuit', href: '/soins-infirmiers-nuit' },
];

export default function SoinsInfirmiersNuit() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <BreadcrumbJsonLd items={breadcrumbItems} />

      <div className="bg-bg-light min-h-screen">
        <article className="max-w-3xl mx-auto px-6 max-md:px-4 py-24 max-md:py-16">
          {/* Breadcrumb */}
          <nav aria-label="Fil d'Ariane" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-text-muted">
              <li>
                <a href="/" className="hover:text-teal transition-colors">
                  Accueil
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-text-body font-medium">
                Soins infirmiers de nuit
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark leading-tight mb-10">
            Soins Infirmiers à Domicile de Nuit : Guide Complet
          </h1>

          <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-text-dark prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-text-body prose-p:leading-relaxed prose-a:text-teal-dark prose-a:no-underline hover:prose-a:underline prose-strong:text-text-dark prose-li:text-text-body prose-ul:my-4 prose-li:my-1">

            <h2>Qu&apos;est-ce qu&apos;un soin infirmier de nuit à domicile ?</h2>
            <p>
              Un soin infirmier de nuit à domicile est un acte de soin réalisé par
              une infirmière diplômée d&apos;État (IDEL) qui se déplace au domicile du
              patient entre 20h et 8h du matin. Contrairement aux services
              d&apos;urgence comme le SAMU (15) ou SOS Médecins, il s&apos;agit de soins
              programmés, prescrits par un médecin, qui s&apos;inscrivent dans un plan
              de traitement continu.
            </p>
            <p>
              Les infirmières libérales de nuit sont habilitées à réaliser tous les
              actes infirmiers sur prescription médicale : injections, perfusions,
              pansements, nursing, surveillance, et bien plus. Le besoin de soins
              nocturnes à domicile augmente en France, porté par le développement du
              maintien à domicile, de l&apos;hospitalisation à domicile (HAD) et le
              vieillissement de la population.
            </p>

            <h2>Qui peut bénéficier de soins infirmiers de nuit ?</h2>
            <p>
              Les soins de nuit à domicile s&apos;adressent à un large éventail de
              patients, sans critère d&apos;âge :
            </p>
            <ul>
              <li>
                <strong>Personnes âgées en perte d&apos;autonomie :</strong> aide au
                coucher, nursing, prévention des chutes nocturnes, surveillance.
              </li>
              <li>
                <strong>Patients en{' '}
                <a href="/blog/soins-palliatifs-domicile-nuit">soins palliatifs</a>
                {' '}:</strong> gestion de la douleur, soins de confort,
                accompagnement de fin de vie.
              </li>
              <li>
                <strong>Malades chroniques :</strong> patients{' '}
                <a href="/blog/diabete-insuline-soins-nuit">diabétiques</a>{' '}
                nécessitant des injections d&apos;insuline ou une surveillance
                glycémique nocturne, insuffisants respiratoires.
              </li>
              <li>
                <strong>Patients sous{' '}
                <a href="/blog/perfusions-domicile-nuit">perfusion</a> :</strong>
                {' '}antibiothérapie, nutrition parentérale, hydratation,
                chimiothérapie à domicile.
              </li>
              <li>
                <strong>Retours d&apos;hospitalisation :</strong> surveillance
                post-opératoire, soins de pansements complexes.
              </li>
              <li>
                <strong>Patients psychiatriques :</strong> accompagnement et
                surveillance nocturne dans un cadre bienveillant.
              </li>
            </ul>

            <h2>Quels soins sont réalisés la nuit ?</h2>

            <h3>Soins techniques</h3>
            <p>
              Perfusions (antibiothérapie, hydratation, chimiothérapie à domicile),
              nutrition entérale et parentérale, suivi du diabète (glycémie
              capillaire, injection d&apos;insuline), dialyse péritonéale,
              administration des traitements (injections, pansements complexes), et
              surveillance post-opératoire.
            </p>

            <h3>Soins d&apos;accompagnement</h3>
            <p>
              Aide au coucher et installation pour la nuit, nursing (toilette, soins
              d&apos;hygiène, changes), prévention d&apos;escarres, soins de confort,
              accompagnement des patients psychiatriques, et surveillance nocturne.
            </p>

            <h3>Soins palliatifs</h3>
            <p>
              Gestion de la douleur (administration d&apos;antalgiques, PCA), soins de
              confort de fin de vie, accompagnement du patient et de la famille,
              collaboration avec les équipes d&apos;HAD, et respect de la dignité et des
              volontés du patient.
            </p>

            <h2>Comment faire appel à une infirmière de nuit ?</h2>
            <p>
              La démarche est simple et se déroule en quatre étapes :
            </p>
            <ol>
              <li>
                <strong>Votre médecin prescrit :</strong> votre médecin traitant ou
                hospitalier établit une ordonnance pour des soins infirmiers de nuit.
              </li>
              <li>
                <strong>Vous nous appelez :</strong> un appel au{' '}
                <a href={`tel:${siteConfig.phoneFull}`}>{siteConfig.phone}</a> et
                nous évaluons vos besoins pour organiser la prise en charge.
              </li>
              <li>
                <strong>Nous gérons les formalités :</strong> nous nous occupons de
                tout avec l&apos;Assurance Maladie et votre mutuelle. Le tiers payant
                est appliqué.
              </li>
              <li>
                <strong>Nous venons chez vous :</strong> une infirmière diplômée se
                déplace à votre domicile entre 20h et 8h, 7 jours sur 7. Découvrez{' '}
                <a href="/blog/deroulement-nuit-infirmiere-domicile">
                  comment se passe une nuit concrètement
                </a>.
              </li>
            </ol>

            <h2>Prise en charge et remboursement</h2>
            <p>
              Nos actes sont conventionnés par l&apos;Assurance Maladie et facturés
              selon la nomenclature générale des actes professionnels (NGAP). Le
              tiers payant est appliqué : dans la plupart des cas, vous n&apos;avancez
              pas les frais.
            </p>
            <p>
              Selon votre couverture, la prise en charge peut être totale : patients
              en ALD (affection de longue durée) à 100%, bénéficiaires de la CMU ou
              CSS, ou patients dont la mutuelle couvre le ticket modérateur. Nous
              vous informons sur votre prise en charge avant toute intervention.
            </p>

            <h2>Soins de nuit dans le Pays de Retz</h2>
            <p>
              <strong>Nocti Retz Santé</strong> est un cabinet d&apos;infirmières
              libérales spécialisé dans les soins de nuit à domicile dans le Pays de
              Retz (Loire-Atlantique). Notre équipe cumule plus de 20 ans
              d&apos;expérience en soins infirmiers et intervient 7 jours sur 7, de 20h
              à 8h, y compris les weekends et jours fériés.
            </p>
            <p>
              Nous intervenons à Arthon-en-Retz, Fresnay-en-Retz,
              Saint-Père-en-Retz et dans les communes environnantes. Notre
              engagement : des soins personnalisés, réalisés avec compétence et
              bienveillance, dans le respect de votre intimité et de votre dignité.
            </p>
            <p>
              Que vous soyez un patient, un{' '}
              <a href="/blog/aidants-familiaux-epuisement-nuit">aidant familial</a>{' '}
              ou un professionnel de santé cherchant un relais nocturne, nous sommes
              là pour vous.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-16 p-8 md:p-10 bg-night rounded-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-text-white mb-3">
              Contactez Nocti Retz Santé
            </h2>
            <p className="text-text-light mb-6 max-w-lg mx-auto">
              Besoin de soins infirmiers de nuit dans le Pays de Retz ? Appelez-nous
              ou remplissez notre formulaire de contact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" href={`tel:${siteConfig.phoneFull}`}>
                <Phone className="w-5 h-5" />
                Appeler le {siteConfig.phone}
              </Button>
              <Button variant="outline-light" size="lg" href="/#contact">
                Formulaire de contact
              </Button>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
