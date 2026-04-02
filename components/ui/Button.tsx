'use client';

import { cn } from '@/lib/utils';
import type { ReactNode, ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'gold' | 'teal' | 'outline-light' | 'outline-dark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: never;
  type?: never;
  [key: `data-${string}`]: string | undefined;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  gold: 'bg-gold text-text-dark font-semibold hover:bg-gold-hover shadow-sm hover:shadow-lg',
  teal: 'bg-teal text-night font-semibold hover:bg-teal-dark shadow-sm hover:shadow-lg',
  'outline-light':
    'border-2 border-text-white/30 text-text-white hover:bg-text-white/10 hover:border-text-white/50',
  'outline-dark':
    'border-2 border-border text-text-dark hover:bg-text-dark/5 hover:border-text-dark/30',
  ghost: 'text-text-body hover:bg-text-dark/5',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm rounded-lg gap-2',
  md: 'px-6 py-3 text-base rounded-xl gap-2',
  lg: 'px-8 py-4 text-lg rounded-xl gap-3',
};

export default function Button({
  variant = 'gold',
  size = 'md',
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center transition-all duration-300 cursor-pointer',
    'focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2',
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if ('href' in props && props.href !== undefined) {
    const { href, target, rel, ...rest } = props as ButtonAsLink;
    return (
      <a href={href} target={target} rel={rel} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { ...buttonProps } = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
