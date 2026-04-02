// TODO: Brancher Google Analytics 4 / Plausible / Matomo ici
// Les éléments de conversion ont des attributs data-track="..."
// Le composant CookieBanner gère le consentement (à brancher sur le script choisi)

import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/data/site-config';
import SkipToContent from '@/components/layout/SkipToContent';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CookieBanner from '@/components/layout/CookieBanner';
import JsonLd from '@/components/seo/JsonLd';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Nocti Retz Santé — Soins Infirmiers à Domicile de Nuit | Pays de Retz',
    template: '%s | Nocti Retz Santé',
  },
  description: siteConfig.description,
  keywords: [
    'infirmière de nuit Pays de Retz',
    'soins infirmiers domicile nuit',
    'IDEL de nuit Loire-Atlantique',
    'infirmière nuit Arthon-en-Retz',
    'soins palliatifs nuit domicile',
    'perfusion nuit domicile',
    'aide au coucher infirmière',
    'nursing nuit personne âgée',
    'soins nuit weekend',
    'Nocti Retz Santé',
  ],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: siteConfig.name,
    title: 'Nocti Retz Santé — Soins Infirmiers à Domicile de Nuit',
    description: siteConfig.description,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phoneFull,
  email: siteConfig.email,
  areaServed: {
    '@type': 'GeoCircle',
    name: siteConfig.zone,
  },
  openingHours: 'Mo-Su 20:00-08:00',
  sameAs: [siteConfig.linkedin, siteConfig.facebook],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${plusJakarta.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <SkipToContent />
        <JsonLd data={organizationJsonLd} />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
