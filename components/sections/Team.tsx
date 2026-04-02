'use client';

import { motion } from 'framer-motion';
import { Ear, ShieldCheck, Heart, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import Placeholder from '@/components/ui/Placeholder';

interface TeamValue {
  icon: LucideIcon;
  title: string;
  description: string;
}

const values: TeamValue[] = [
  {
    icon: Ear,
    title: 'Écoute',
    description:
      'Chaque patient est unique. Nous prenons le temps de comprendre vos besoins, vos habitudes et vos inquiétudes.',
  },
  {
    icon: ShieldCheck,
    title: 'Compétence',
    description:
      "Plus de 20 ans d'expérience cumulée. Formation continue. Respect strict des protocoles médicaux.",
  },
  {
    icon: Heart,
    title: 'Bienveillance',
    description:
      'La nuit peut être anxiogène. Notre présence chaleureuse et professionnelle rassure les patients et leurs proches.',
  },
];

export default function Team() {
  return (
    <SectionWrapper id="team" theme="light">
      <SectionHeading
        badge="Notre équipe"
        title="Des infirmières d'expérience. Diplômées, engagées, humaines."
        subtitle="Notre équipe cumule plus de 20 ans d'expérience en soins infirmiers. Nous exerçons dans le respect du code de déontologie et du décret de compétences infirmières."
      />

      <div className="grid lg:grid-cols-[60%_40%] gap-12 mt-12 items-start">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <p className="text-text-body leading-relaxed">
            Chez Nocti Retz Santé, chaque infirmière est diplômée d&apos;État et
            inscrite à l&apos;Ordre National des Infirmiers. Nous avons choisi de
            nous spécialiser dans les soins de nuit parce que c&apos;est là que les
            patients ont le plus besoin d&apos;une présence compétente et
            rassurante.
          </p>
          <p className="text-text-body leading-relaxed">
            Nous travaillons en collaboration étroite avec votre médecin traitant,
            les services hospitaliers, les HAD et les SSIAD du secteur. Cette
            coordination garantit une continuité des soins sans faille entre le
            jour et la nuit.
          </p>
          <p className="text-text-body leading-relaxed">
            Notre engagement : des soins personnalisés, adaptés à votre rythme et
            à votre environnement, dans le respect de votre intimité et de votre
            dignité.
          </p>
        </motion.div>

        {/* Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Placeholder
            icon={Users}
            label="L'équipe Nocti Retz Santé"
            aspectRatio="4/3"
          />
        </motion.div>
      </div>

      {/* Values grid */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {values.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center mb-5">
              <value.icon className="w-6 h-6 text-teal" />
            </div>
            <h3 className="font-display text-xl font-semibold text-text-dark mb-3">
              {value.title}
            </h3>
            <p className="text-text-body leading-relaxed">{value.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
