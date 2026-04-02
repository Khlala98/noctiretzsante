'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, MapPin, CircleCheck, AlertTriangle } from 'lucide-react';
import { LinkedInIcon, FacebookIcon } from '@/components/ui/SocialIcons';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';

import ContactFormFields from '@/components/sections/ContactFormFields';
import ContactSuccess from '@/components/sections/ContactSuccess';

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <SectionWrapper id="contact" theme="light">
      <SectionHeading
        badge="Contact"
        title="Besoin de soins infirmiers de nuit ? Contactez-nous."
        subtitle="Par téléphone pour une prise en charge rapide, ou via ce formulaire. Nous vous répondons sous 24h."
      />

      <div className="grid lg:grid-cols-2 gap-12 mt-12">
        {/* Left — Contact info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <a
            href={`tel:${siteConfig.phoneFull}`}
            className="flex items-center gap-4 group"
          >
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <Phone className="w-7 h-7 text-gold" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gold">{siteConfig.phone}</p>
              <p className="text-sm text-text-muted">Appel direct</p>
            </div>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-teal" />
            </div>
            <div>
              <p className="text-text-dark font-medium">{siteConfig.email}</p>
              <p className="text-sm text-text-muted">Email</p>
            </div>
          </a>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-teal" />
            </div>
            <div>
              <p className="text-text-dark font-medium">{siteConfig.hours}, {siteConfig.days}</p>
              <p className="text-sm text-text-muted">Horaires</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-teal" />
            </div>
            <div>
              <p className="text-text-dark font-medium">{siteConfig.zone}, Loire-Atlantique</p>
              <p className="text-sm text-text-muted">Zone d&apos;intervention</p>
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4 pt-2">
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-night/5 flex items-center justify-center text-text-muted hover:text-primary transition-colors"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-night/5 flex items-center justify-center text-text-muted hover:text-primary transition-colors"
            >
              <FacebookIcon className="w-5 h-5" />
            </a>
          </div>

          {/* Emergency notice */}
          <div className="bg-bg-warm rounded-xl p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <p className="text-sm text-text-body">
              En cas d&apos;urgence médicale, appelez le{' '}
              <strong>15 (SAMU)</strong> ou le <strong>112</strong>.
            </p>
          </div>
        </motion.div>

        {/* Right — Form or success */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {isSubmitted ? (
            <ContactSuccess />
          ) : (
            <ContactFormFields onSuccess={() => setIsSubmitted(true)} />
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
