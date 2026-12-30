import React from 'react';
import Image from 'next/image';

export function RipeyieldLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <Image
        src="/assets/aistudio/RipeYield_Dark_Logo_00c7eba0.png"
        alt="Ripeyield"
        width={155}
        height={33}
        priority
        referrerPolicy="no-referrer"
        className="block dark:hidden h-[24px] sm:h-[26px] w-auto select-none"
      />
      <Image
        src="/assets/aistudio/RipeYield-Light-Logo_125a1369.png"
        alt="Ripeyield"
        width={155}
        height={33}
        priority
        referrerPolicy="no-referrer"
        className="hidden dark:block h-[24px] sm:h-[26px] w-auto select-none"
      />
    </span>
  );
}
