'use client';

import { motion } from 'framer-motion';
import { CreditCard, FileCheck, Percent, HelpCircle, Phone, Check } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';

interface CoveragePoint {
  icon: LucideIcon;
  title: string;
  description: string;
}

const coveragePoints: CoveragePoint[] = [
  {
    icon: CreditCard,
    title: 'Tiers payant appliqué',
    description:
      "Dans la plupart des cas, vous n'avancez pas les frais. Nous facturons directement l'Assurance Maladie et votre mutuelle.",
  },
  {
    icon: FileCheck,
    title: 'Nomenclature NGAP',
    description:
      'Tous nos actes respectent la nomenclature générale des actes professionnels. La tarification est réglementée et transparente.',
  },
  {
    icon: Percent,
    title: 'Prise en charge selon votre couverture',
    description:
      'Selon votre régime (ALD, CMU, mutuelle), la prise en charge peut être partielle ou totale. Nous vous renseignons avant toute intervention.',
  },
  {
    icon: HelpCircle,
    title: "Pas d'ordonnance ? Appelez-nous.",
    description:
      "Si vous n'avez pas encore d'ordonnance, nous pouvons vous guider dans les démarches. Un simple appel suffit.",
  },
];

const summaryItems = [
  'Conventionné Assurance Maladie',
  'Tiers payant',
  'Prise en charge ALD à 100%',
  'CMU / CSS accepté',
  'Toutes mutuelles',
];

export default function Coverage() {
  return (
    <SectionWrapper id="coverage" theme="warm">
      <SectionHeading
        badge="Prise en charge"
        title="Conventionné Assurance Maladie. Vous n'avancez (presque) rien."
        subtitle="Nos actes sont pris en charge selon la nomenclature NGAP. Le tiers payant est appliqué."
        theme="light"
      />

      <div className="grid lg:grid-cols-2 gap-12 mt-12">
        {/* Left — Coverage points */}
        <div className="grid sm:grid-cols-2 gap-6">
          {coveragePoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center mb-4">
                <point.icon className="w-5 h-5 text-teal" />
              </div>
              <h3 className="font-display text-base font-semibold text-text-dark mb-2">
                {point.title}
              </h3>
              <p className="text-sm text-text-body leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Right — Summary card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-night rounded-2xl p-8 lg:p-10 flex flex-col justify-between"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-text-white mb-8">
              Votre prise en charge
            </h3>
            <ul className="space-y-4" role="list">
              {summaryItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-teal shrink-0" />
                  <span className="text-text-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Button
              variant="gold"
              size="lg"
              href={`tel:${siteConfig.phoneFull}`}
              className="w-full"
            >
              <Phone className="w-5 h-5" />
              Vérifier votre prise en charge
            </Button>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
