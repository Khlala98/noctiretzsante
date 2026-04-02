'use client';

import { useState, useEffect } from 'react';
import { Moon, Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { navigationLinks } from '@/data/navigation';
import { siteConfig } from '@/data/site-config';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 50);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 backdrop-blur-lg bg-night/90 border-b transition-shadow duration-300',
        isScrolled ? 'border-border-dark shadow-lg' : 'border-transparent'
      )}
      role="banner"
    >
      <nav
        className="max-w-6xl mx-auto px-6 max-md:px-4 flex items-center justify-between h-16"
        aria-label="Navigation principale"
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <Moon className="w-5 h-5 text-gold group-hover:text-gold-hover transition-colors" />
          <span className="font-display text-lg font-bold text-text-white">
            {siteConfig.name}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-text-light hover:text-text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            variant="gold"
            size="sm"
            href={`tel:${siteConfig.phoneFull}`}
          >
            <Phone className="w-4 h-4" />
            Appeler maintenant
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-text-white p-2"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-night border-t border-border-dark"
          >
            <ul className="flex flex-col px-6 py-4 gap-1" role="list">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block py-3 text-text-light hover:text-text-white transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <Button
                  variant="gold"
                  size="sm"
                  href={`tel:${siteConfig.phoneFull}`}
                  className="w-full"
                >
                  <Phone className="w-4 h-4" />
                  Appeler maintenant
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
