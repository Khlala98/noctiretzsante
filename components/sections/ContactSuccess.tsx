import { CircleCheck } from 'lucide-react';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/data/site-config';

export default function ContactSuccess() {
  return (
    <div
      className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center"
      data-track="contact_success"
    >
      <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mb-6">
        <CircleCheck className="w-10 h-10 text-teal" />
      </div>
      <h3 className="font-display text-2xl font-bold text-text-dark mb-4">
        Demande envoyée.
      </h3>
      <p className="text-text-body leading-relaxed mb-8 max-w-md">
        Nous vous recontacterons dans les 24h. Pour une prise en charge urgente,
        appelez-nous directement au{' '}
        <a
          href={`tel:${siteConfig.phoneFull}`}
          className="text-gold font-semibold hover:text-gold-hover transition-colors"
        >
          {siteConfig.phone}
        </a>
        .
      </p>
      <Button variant="teal" href="#">
        Retour à l&apos;accueil
      </Button>
    </div>
  );
}
