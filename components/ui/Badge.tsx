import { cn } from '@/lib/utils';
import type { SectionTheme } from '@/types';
import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  theme?: SectionTheme;
  className?: string;
}

export default function Badge({ children, theme = 'light', className }: BadgeProps) {
  const isDark = theme === 'dark';

  return (
    <span
      className={cn(
        'inline-block px-4 py-1.5 text-sm font-semibold rounded-full',
        isDark ? 'bg-teal/20 text-teal' : 'bg-teal/10 text-teal-dark',
        className
      )}
    >
      {children}
    </span>
  );
}
