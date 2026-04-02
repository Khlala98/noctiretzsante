'use client';

import { motion } from 'framer-motion';
import { FileText, Phone, ClipboardCheck, Home } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

interface Step {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    icon: FileText,
    title: 'Votre médecin prescrit',
    description:
      'Votre médecin traitant ou hospitalier établit une ordonnance pour des soins infirmiers de nuit. C\'est le point de départ.',
  },
  {
    number: 2,
    icon: Phone,
    title: 'Vous nous appelez',
    description:
      'Un simple appel au 06 86 79 76 85 et nous organisons la prise en charge. Nous évaluons vos besoins et planifions les interventions.',
  },
  {
    number: 3,
    icon: ClipboardCheck,
    title: 'On gère les formalités',
    description:
      "Nous nous occupons de tout avec l'Assurance Maladie et votre mutuelle. Tiers payant appliqué : vous n'avancez rien dans la plupart des cas.",
  },
  {
    number: 4,
    icon: Home,
    title: 'On vient chez vous',
    description:
      'Une infirmière diplômée se déplace à votre domicile entre 20h et 8h. Même le weekend. Même les jours fériés.',
  },
];

function StepCard({ step, index }: { step: Step; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="flex flex-col items-center text-center"
    >
      {/* Number circle */}
      <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center mb-4 shadow-lg">
        <span className="text-xl font-bold text-text-dark">{step.number}</span>
      </div>

      {/* Icon */}
      <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center mb-4">
        <step.icon className="w-6 h-6 text-teal" />
      </div>

      <h3 className="font-display text-lg font-semibold text-text-dark mb-3">
        {step.title}
      </h3>
      <p className="text-sm text-text-body leading-relaxed max-w-xs">
        {step.description}
      </p>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works" theme="light">
      <SectionHeading
        badge="Comment ça marche"
        title="De la prescription à votre domicile, en toute simplicité."
        subtitle="Pas de démarches complexes. Votre médecin prescrit, on s'occupe du reste."
      />

      {/* Desktop: horizontal with connectors */}
      <div className="hidden md:block mt-16">
        <div className="relative grid grid-cols-4 gap-8">
          {/* Connector line */}
          <div className="absolute top-7 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-border" />

          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>

      {/* Mobile: vertical with left line */}
      <div className="md:hidden mt-12">
        <div className="relative pl-10">
          {/* Vertical connector */}
          <div className="absolute left-[27px] top-0 bottom-0 w-px border-l-2 border-dashed border-border" />

          <div className="space-y-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Number circle on the line */}
                <div className="absolute -left-10 top-0 w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-lg z-10">
                  <span className="text-xl font-bold text-text-dark">
                    {step.number}
                  </span>
                </div>

                <div className="pl-8 pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <step.icon className="w-5 h-5 text-teal" />
                    <h3 className="font-display text-lg font-semibold text-text-dark">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-text-body leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
