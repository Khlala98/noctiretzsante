'use client';

import { motion } from 'framer-motion';
import { MapPin, Map } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import Placeholder from '@/components/ui/Placeholder';
import { communes } from '@/data/zone';

export default function ZoneIntervention() {
  return (
    <SectionWrapper id="zone" theme="dark">
      <SectionHeading
        badge="Zone d'intervention"
        title="Nous intervenons dans tout le Pays de Retz."
        subtitle="De 20h à 8h, 7 jours sur 7, nos infirmières se déplacent à votre domicile dans les communes suivantes."
        theme="dark"
      />

      <div className="grid lg:grid-cols-2 gap-12 mt-12">
        {/* Communes list */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-2 gap-3">
            {communes.map((commune, index) => (
              <motion.div
                key={commune}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex items-center gap-3 bg-night-light rounded-xl px-4 py-3 border border-border-dark"
              >
                <MapPin className="w-4 h-4 text-teal shrink-0" />
                <span className="text-sm text-text-light">{commune}</span>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-sm text-text-light/70">
            Votre commune n&apos;est pas listée ? Appelez-nous — nous étudions
            chaque demande.
          </p>
        </motion.div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Placeholder
            icon={Map}
            label="Carte du Pays de Retz — Zone d'intervention Nocti Retz Santé"
            theme="dark"
            aspectRatio="4/3"
            className="border border-border-dark"
          />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
