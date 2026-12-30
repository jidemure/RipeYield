'use client';

import React from 'react';
import type { ServiceId } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { useRipeyield } from './ThemeAndLocaleProvider';

interface QuoteTriggerButtonProps {
  serviceId?: ServiceId;
  label?: string;
  variant?: 'primary' | 'accent' | 'secondary' | 'dark';
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function QuoteTriggerButton({
  serviceId = 'web-design-development',
  label = 'Get custom pricing',
  variant = 'primary',
  fullWidth = false,
  size = 'md',
}: QuoteTriggerButtonProps) {
  const { openQuote } = useRipeyield();

  return (
    <KineticButton
      label={label}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      onClick={() => openQuote(serviceId)}
    />
  );
}
