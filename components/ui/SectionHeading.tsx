import { cn } from '@/lib/utils';
import type { SectionTheme } from '@/types';
import Badge from '@/components/ui/Badge';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  theme?: SectionTheme;
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  theme = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  return (
    <div className={cn('text-center max-w-3xl mx-auto', className)}>
      {badge && (
        <div className="mb-4">
          <Badge theme={theme}>{badge}</Badge>
        </div>
      )}
      <h2
        className={cn(
          'font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight',
          isDark ? 'text-text-white' : 'text-text-dark'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-lg md:text-xl leading-relaxed',
            isDark ? 'text-text-light' : 'text-text-muted'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
