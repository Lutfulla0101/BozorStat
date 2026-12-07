'use client';

import Image from 'next/image';

export default function BozorStatLogo({ variant = 'dark', size = 'md', className = '' }) {
  const heightClass =
    size === 'sm'
      ? 'h-8'
      : size === 'lg'
      ? 'h-14'
      : 'h-10';

  if (variant === 'light') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <Image
          src="/images/bozorstat-logo-light.png"
          alt="BozorStat"
          width={756}
          height={208}
          className={`${size === 'sm' ? 'h-8' : 'h-10'} w-auto object-contain`}
          priority
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/bozorstat-logo.png"
        alt="BozorStat"
        width={756}
        height={208}
        className={`${heightClass} w-auto object-contain`}
        priority
      />
    </div>
  );
}
