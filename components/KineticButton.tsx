'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type KineticVariant = 'primary' | 'accent' | 'secondary' | 'dark';
type KineticSize = 'sm' | 'md' | 'lg';

interface KineticButtonProps {
  label: string;
  variant?: KineticVariant;
  size?: KineticSize;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  trailing?: React.ReactNode;
  fullWidth?: boolean;
  ariaLabel?: string;
  disabled?: boolean;
}

const variantClasses: Record<KineticVariant, string> = {
  primary:
    'bg-[var(--color-primary)] text-[var(--color-primary-fg)] border-0',
  accent:
    'bg-[var(--color-accent)] text-[#1C241F] border-0',
  secondary:
    'ry-btn-secondary bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)]',
  dark:
    'bg-[var(--bg-ink)] text-[var(--bg-canvas)] border-0 hover:opacity-90',
};

const sizeClasses: Record<KineticSize, string> = {
  sm: 'h-[40px] px-[18px] text-[14px]',
  md: 'h-[46px] px-[22px] text-[15px]',
  lg: 'h-[46px] px-[22px] text-[15px]',
};

export function KineticButton({
  label,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className,
  trailing,
  fullWidth = false,
  ariaLabel,
  disabled = false,
}: KineticButtonProps) {
  const isPrimary = variant === 'primary';
  const isAccent = variant === 'accent';
  const isSecondary = variant === 'secondary';

  const labelColorClass = isPrimary
    ? 'text-[var(--color-primary-fg)]'
    : isAccent
    ? 'text-[#1C241F]'
    : variant === 'dark'
    ? 'text-[var(--bg-canvas)]'
    : 'text-[var(--text-primary)]';

  const hoverLabelColorClass = isPrimary
    ? 'text-[var(--color-primary-fg)]'
    : isAccent
    ? 'text-[#1C241F]'
    : isSecondary
    ? 'text-[var(--color-primary-fg)]'
    : labelColorClass;

  const sweepColorClass = isPrimary
    ? 'bg-[var(--color-primary-hover)]'
    : isAccent
    ? 'bg-[#FFFFFF]'
    : 'bg-[var(--color-primary)]';

  const buttonClasses = cn(
    'ry-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] disabled:opacity-55 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className
  );

  const innerContent = (
    <>
      {isPrimary || isAccent || isSecondary ? (
        <span aria-hidden="true" className={cn('ry-btn-sweep', sweepColorClass)} />
      ) : null}

      <span className="ry-label-clip" aria-hidden="true">
        <span className={cn('ry-label-sizer', labelColorClass)}>{label}</span>
        <span className={cn('ry-label-primary', labelColorClass)}>{label}</span>
        <span className={cn('ry-label-hover', hoverLabelColorClass)}>{label}</span>
      </span>

      <span className="sr-only">{label}</span>

      {trailing ? (
        <span className="relative z-[1] inline-flex items-center transition-transform duration-200">
          {trailing}
        </span>
      ) : null}
    </>
  );

  return (
    <span className={cn('ry-btn-wrapper', fullWidth && 'ry-btn-wrapper-full')}>
      {href ? (
        <Link
          href={href}
          onClick={onClick}
          aria-label={ariaLabel || label}
          className={buttonClasses}
        >
          {innerContent}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel || label}
          className={buttonClasses}
        >
          {innerContent}
        </button>
      )}
      <span
        aria-hidden="true"
        className={cn(
          'ry-btn-halo',
          isPrimary ? 'ry-btn-halo-primary' : 'border-transparent'
        )}
      />
    </span>
  );
}
