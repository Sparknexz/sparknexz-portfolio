import React from 'react';

interface BrandLogoProps {
  variant?: 'horizontal' | 'emblem';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * SparkNexz 2.0 Brand Mark
 * Temporary code-authored SVG preserving the defining SparkNexz elements:
 * electric cyan lightning bolt, white code brackets, orbital ring, dark navy ground,
 * and white "Spark" + cyan "Nexz" wordmark.
 */
export function BrandEmblem({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dims =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';

  return (
    <svg
      className={`${dims} shrink-0 ${className}`}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#081525" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        stroke="rgba(0, 229, 255, 0.28)"
        strokeWidth="1.5"
      />
      {/* Orbital Ring */}
      <ellipse
        cx="32"
        cy="32"
        rx="23"
        ry="11.5"
        transform="rotate(-24 32 32)"
        stroke="#0099FF"
        strokeOpacity="0.78"
        strokeWidth="2"
      />
      {/* White Code Brackets */}
      <path
        d="M19 23L10 32L19 41"
        stroke="#F8FAFC"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M45 23L54 32L45 41"
        stroke="#F8FAFC"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Electric Cyan Lightning Bolt */}
      <path
        d="M35 12L22 34H31.5L28 52L43 29H33L35 12Z"
        fill="#00E5FF"
      />
    </svg>
  );
}

export default function BrandLogo({
  variant = 'horizontal',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  if (variant === 'emblem') {
    return <BrandEmblem size={size} className={className} />;
  }

  const textSize =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-[20px] sm:text-[22px]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BrandEmblem size={size} />
      <span
        className={`font-display font-bold tracking-tight leading-none whitespace-nowrap ${textSize}`}
      >
        <span className="text-ink">Spark</span>
        <span className="text-cyan">Nexz</span>
      </span>
    </span>
  );
}
