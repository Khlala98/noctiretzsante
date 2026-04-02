'use client';

import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { siteConfig } from '@/data/site-config';

export default function PhoneButton() {
  return (
    <motion.div
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 2, ease: 'easeOut' }}
      className="fixed bottom-6 right-6 z-50"
    >
      {/* Badge 7j/7 */}
      <span className="absolute -top-2 -left-2 bg-teal text-night text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
        7j/7
      </span>

      <a
        href={`tel:${siteConfig.phoneFull}`}
        aria-label="Appeler Nocti Retz Santé"
        data-track="cta_phone_floating"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-gold text-white shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
      >
        <Phone className="w-6 h-6" />
      </a>
    </motion.div>
  );
}
