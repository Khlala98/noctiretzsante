'use client';

import { useState } from 'react';
import { Cookie } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4"
          role="dialog"
          aria-label="Gestion des cookies"
        >
          <div className="max-w-4xl mx-auto bg-night-light border border-border-dark rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Cookie className="w-6 h-6 text-gold shrink-0" />
              <p className="text-sm text-text-light flex-1">
                Ce site utilise des cookies pour améliorer votre expérience de navigation.
                En continuant, vous acceptez notre{' '}
                <a
                  href="/politique-confidentialite"
                  className="text-teal underline hover:text-teal-dark transition-colors"
                >
                  politique de confidentialité
                </a>
                .
              </p>
              <div className="flex gap-3 shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsVisible(false)}
                  className="text-text-light hover:text-text-white"
                >
                  Refuser
                </Button>
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => setIsVisible(false)}
                >
                  Accepter
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
