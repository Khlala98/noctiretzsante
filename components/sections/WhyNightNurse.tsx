'use client';

import { motion } from 'framer-motion';
import { Syringe, Moon, HeartPulse, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

interface ReasonCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const reasons: ReasonCard[] = [
  {
    icon: Syringe,
    title: 'Traitements qui ne peuvent pas attendre',
    description:
      'Certaines perfusions, injections et traitements doivent être administrés à heures fixes — y compris la nuit. Nous assurons la continuité thérapeutique sans interruption.',
  },
  {
    icon: Moon,
    title: 'Le coucher, un moment critique',
    description:
      "Pour les personnes âgées ou en perte d'autonomie, le passage au lit est un moment à risque : chutes, angoisse, douleur. Notre présence sécurise cette transition.",
  },
  {
    icon: HeartPulse,
    title: 'Soins palliatifs et confort nocturne',
    description:
      'La nuit est souvent le moment le plus difficile pour les patients en soins palliatifs et leurs proches. Nous apportons confort, gestion de la douleur et une présence humaine.',
  },
  {
    icon: Users,
    title: 'Soulager les aidants familiaux',
    description:
      "Les proches qui veillent chaque nuit s'épuisent. Notre intervention leur permet de dormir en sachant que leur parent est entre de bonnes mains.",
  },
];

export default function WhyNightNurse() {
  return (
    <SectionWrapper id="why-night-nurse" theme="warm">
      <SectionHeading
        badge="Pourquoi des soins de nuit ?"
        title="La nuit, les soins ne s'arrêtent pas."
        subtitle="Certaines situations médicales ne peuvent pas attendre le matin. Voilà pourquoi nous sommes là."
        theme="light"
      />

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center mb-5">
              <reason.icon className="w-6 h-6 text-teal" />
            </div>
            <h3 className="font-display text-xl font-semibold text-text-dark mb-3">
              {reason.title}
            </h3>
            <p className="text-text-body leading-relaxed">{reason.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
