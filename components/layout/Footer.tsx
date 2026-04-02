import { Phone, Mail, Clock, Moon } from 'lucide-react';
import { LinkedInIcon, FacebookIcon } from '@/components/ui/SocialIcons';
import { siteConfig } from '@/data/site-config';

const footerColumns = [
  {
    title: 'Soins',
    links: [
      { label: 'Soins techniques', href: '#services' },
      { label: 'Accompagnement', href: '#services' },
      { label: 'Soins palliatifs', href: '#services' },
    ],
  },
  {
    title: 'Informations',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Soins infirmiers de nuit', href: '/soins-infirmiers-nuit' },
      { label: "Zone d'intervention", href: '#zone' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: 'Mentions légales', href: '/mentions-legales' },
      { label: 'Politique de confidentialité', href: '/politique-confidentialite' },
      { label: 'Plan du site', href: '/plan-du-site' },
    ],
  },
] as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-night text-text-light" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6 max-md:px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-text-white font-semibold mb-4">
                {col.title}
              </h3>
              <ul className="space-y-3" role="list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-light hover:text-teal transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h3 className="font-display text-text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3" role="list">
              <li>
                <a
                  href={`tel:${siteConfig.phoneFull}`}
                  className="flex items-center gap-2 text-sm text-text-light hover:text-teal transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm text-text-light hover:text-teal transition-colors"
                >
                  <Mail className="w-4 h-4 text-teal" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-teal" />
                <span>{siteConfig.hours}, {siteConfig.days}</span>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Nocti Retz Santé"
                  className="text-text-light hover:text-teal transition-colors"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Nocti Retz Santé"
                  className="text-text-light hover:text-teal transition-colors"
                >
                  <FacebookIcon />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border-dark flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Moon className="w-4 h-4 text-gold" />
            <span className="text-sm text-text-muted">
              © {currentYear} {siteConfig.name}. Tous droits réservés.
            </span>
          </div>
          <p className="text-xs text-text-muted text-center">
            Infirmières diplômées d&apos;État — Conventionné Assurance Maladie
          </p>
        </div>
      </div>
    </footer>
  );
}
