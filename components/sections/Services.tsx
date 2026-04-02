'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import { serviceCategories } from '@/data/services';

const accentColors: Record<string, { icon: string; check: string; border: string }> = {
  teal: {
    icon: 'bg-teal/20 text-teal',
    check: 'text-teal',
    border: 'border-teal/20',
  },
  gold: {
    icon: 'bg-gold/20 text-gold',
    check: 'text-gold',
    border: 'border-gold/20',
  },
  primary: {
    icon: 'bg-primary/20 text-primary',
    check: 'text-primary',
    border: 'border-primary/20',
  },
};

export default function Services() {
  return (
    <SectionWrapper id="soins" theme="dark">
      <SectionHeading
        badge="Nos soins"
        title="Des soins infirmiers complets, de 20h à 8h."
        subtitle="Chaque acte est réalisé par une infirmière diplômée d'État, dans le respect du code de déontologie et de vos habitudes de vie."
        theme="dark"
      />

      <div className="grid lg:grid-cols-3 gap-8 mt-12">
        {serviceCategories.map((category, catIndex) => {
          const colors = accentColors[category.theme];

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.12 }}
              className="bg-night-light border border-border-dark rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(45,212,191,0.1)] transition-shadow duration-300"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${colors.icon}`}
                >
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-text-white">
                  {category.title}
                </h3>
              </div>

              {/* Service list */}
              <ul className="space-y-4" role="list">
                {category.services.map((service) => (
                  <li
                    key={service.title}
                    className="flex items-start gap-3"
                  >
                    <Check
                      className={`w-5 h-5 shrink-0 mt-0.5 ${colors.check}`}
                    />
                    <span className="text-sm text-text-light leading-relaxed">
                      {service.description}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
