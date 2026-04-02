'use client';

import { motion } from 'framer-motion';
import { Phone, ArrowDown, Heart, Moon, Clock } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import StarField from '@/components/ui/StarField';
import { siteConfig } from '@/data/site-config';

function HeroPlaceholder() {
  return (
    <div className="relative">
      <div
        className="aspect-video rounded-2xl border border-border-dark bg-gradient-to-br from-teal/15 to-primary/15 flex flex-col items-center justify-center"
        role="img"
        aria-label="Infirmière au chevet d'un patient la nuit"
      >
        <div className="flex items-center gap-3 mb-3">
          <Heart className="w-10 h-10 text-teal/60" strokeWidth={1.5} />
          <Moon className="w-8 h-8 text-gold/60" strokeWidth={1.5} />
        </div>
        <span className="text-sm text-text-light text-center px-4">
          Infirmière au chevet d&apos;un patient la nuit
        </span>
      </div>
      {/* Horaire badge flottant */}
      <div className="absolute bottom-4 right-4 bg-gold rounded-xl px-4 py-2 shadow-lg text-center">
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-text-dark" />
          <span className="text-sm font-bold text-text-dark">20h – 08h</span>
        </div>
        <span className="text-xs font-semibold text-text-dark/80">7j/7</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center bg-night bg-[radial-gradient(ellipse_at_top_right,_rgba(45,212,191,0.08)_0%,_transparent_60%)] overflow-hidden"
    >
      <StarField />
      <div className="relative z-10 max-w-6xl mx-auto px-6 max-md:px-4 py-16 w-full">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Texte */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge theme="dark" className="mb-6">
              🌙 Soins infirmiers de nuit — Pays de Retz
            </Badge>

            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-text-white leading-tight mb-6">
              La nuit, nous veillons sur vous.
            </h1>

            <p className="text-lg md:text-xl text-text-light leading-relaxed mb-8 max-w-xl">
              Nocti Retz Santé, ce sont des infirmières diplômées d&apos;État qui se
              déplacent à votre domicile entre 20h et 8h, 7 jours sur 7.
              Perfusions, nursing, soins palliatifs, suivi du diabète — nous
              assurons la continuité de vos soins quand la nuit tombe.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button
                variant="gold"
                size="lg"
                href={`tel:${siteConfig.phoneFull}`}
                data-track="cta_hero_phone"
              >
                <Phone className="w-5 h-5" />
                Nous appeler — {siteConfig.phone}
              </Button>
              <Button variant="outline-light" size="lg" href="#soins">
                <ArrowDown className="w-5 h-5" />
                Découvrir nos soins
              </Button>
            </div>

            <p className="text-sm text-text-light/60">
              Conventionné Assurance Maladie · Tiers payant · 7j/7 y compris
              weekends et fériés
            </p>
          </motion.div>

          {/* Visuel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <HeroPlaceholder />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
