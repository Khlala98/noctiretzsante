import { cn } from '@/lib/utils';
import type { SectionTheme } from '@/types';
import type { ReactNode } from 'react';
import StarField from '@/components/ui/StarField';

interface SectionWrapperProps {
  id: string;
  theme?: SectionTheme;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
}

const themeStyles: Record<SectionTheme, string> = {
  dark: 'bg-night text-text-white',
  light: 'bg-bg-light text-text-dark',
  warm: 'bg-bg-warm text-text-dark',
};

export default function SectionWrapper({
  id,
  theme = 'light',
  children,
  className,
  fullWidth = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-24 px-6 max-md:py-16 max-md:px-4',
        themeStyles[theme],
        className
      )}
    >
      {theme === 'dark' && <StarField />}
      <div className={cn('relative z-10', !fullWidth && 'max-w-6xl mx-auto')}>
        {children}
      </div>
    </section>
  );
}
