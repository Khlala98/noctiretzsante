'use client';

import { motion } from 'framer-motion';
import { Award, Clock, Shield, MapPin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface TrustItem {
  icon: LucideIcon;
  label: string;
}

const trustItems: TrustItem[] = [
  { icon: Award, label: "Diplômées d'État" },
  { icon: Clock, label: '20h – 08h, 7j/7' },
  { icon: Shield, label: 'Conventionné Assurance Maladie' },
  { icon: MapPin, label: 'Pays de Retz' },
];

export default function TrustBanner() {
  return (
    <section className="bg-bg-light py-8 border-y border-border">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto px-6 max-md:px-4"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {trustItems.map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center justify-center gap-3 py-2 ${
                index < trustItems.length - 1
                  ? 'md:border-r md:border-border'
                  : ''
              }`}
            >
              <item.icon className="w-5 h-5 text-teal shrink-0" />
              <span className="text-sm font-medium text-text-body">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
