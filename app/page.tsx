import Hero from '@/components/sections/Hero';
import TrustBanner from '@/components/sections/TrustBanner';
import WhyNightNurse from '@/components/sections/WhyNightNurse';
import Services from '@/components/sections/Services';
import HowItWorks from '@/components/sections/HowItWorks';
import Coverage from '@/components/sections/Coverage';
import ZoneIntervention from '@/components/sections/ZoneIntervention';
import Team from '@/components/sections/Team';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import ContactForm from '@/components/sections/ContactForm';
import PhoneButton from '@/components/sections/PhoneButton';
import JsonLd from '@/components/seo/JsonLd';

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  name: 'Nocti Retz Santé',
  description:
    "Soins infirmiers à domicile de nuit dans le Pays de Retz. Infirmières diplômées d'État.",
  url: 'https://noctiretzsante.fr',
  telephone: '+33686797685',
  email: 'noctiretzsante@outlook.fr',
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 47.12,
      longitude: -1.87,
    },
    geoRadius: '25000',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '20:00',
    closes: '08:00',
  },
  medicalSpecialty: 'Nursing',
  priceRange: 'Conventionné Assurance Maladie',
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <Hero />
      <TrustBanner />
      <WhyNightNurse />
      <Services />
      <HowItWorks />
      <Coverage />
      <ZoneIntervention />
      <Team />
      <Testimonials />
      <FAQ />
      <ContactForm />
      <PhoneButton />
    </>
  );
}
