import { cn } from '@/lib/utils';
import type { SectionTheme } from '@/types';
import type { LucideIcon } from 'lucide-react';

interface PlaceholderProps {
  icon: LucideIcon;
  label: string;
  theme?: SectionTheme;
  aspectRatio?: 'video' | 'square' | '4/3';
  className?: string;
}

const aspectStyles: Record<string, string> = {
  video: 'aspect-video',
  square: 'aspect-square',
  '4/3': 'aspect-[4/3]',
};

export default function Placeholder({
  icon: Icon,
  label,
  theme = 'light',
  aspectRatio = '4/3',
  className,
}: PlaceholderProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl',
        aspectStyles[aspectRatio],
        isDark
          ? 'bg-gradient-to-br from-teal/20 to-primary/20'
          : 'bg-gradient-to-br from-teal/10 to-primary/10',
        className
      )}
      role="img"
      aria-label={label}
    >
      <Icon
        className={cn(
          'w-12 h-12 mb-3',
          isDark ? 'text-teal/60' : 'text-teal-dark/40'
        )}
        strokeWidth={1.5}
      />
      <span
        className={cn(
          'text-sm font-medium',
          isDark ? 'text-text-light' : 'text-text-muted'
        )}
      >
        {label}
      </span>
    </div>
  );
}
