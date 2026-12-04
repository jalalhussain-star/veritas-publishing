import React from 'react';

interface VeritasLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export const VeritasLogo: React.FC<VeritasLogoProps> = ({
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const iconDimension =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';

  const titleClass =
    size === 'sm'
      ? 'text-[19px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[32px] tracking-[0.24em]'
        : 'text-[23px] tracking-[0.22em]';

  const subClass =
    size === 'sm'
      ? 'text-[7.5px] tracking-[0.34em]'
      : size === 'lg'
        ? 'text-[10px] tracking-[0.38em]'
        : 'text-[8.5px] tracking-[0.35em]';

  return (
    <span className={`group inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
      {/* Architectural Open-Book "V" Monogram with Negative-Space Vertical Beam */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${iconDimension} shrink-0 overflow-visible`}
      >
        {/* Left angled open-book folio page */}
        <path
          d="M4.5 7.5 L12.2 9.8 L18.6 27.5 L18.6 35 L15.8 35 Z"
          className="fill-vph-ink transition-transform duration-200 ease-out group-hover:-translate-x-[1px]"
        />
        {/* Crisp inner page bevel highlight */}
        <path
          d="M7.6 8.6 L15.2 31.2"
          stroke="currentColor"
          strokeWidth="0.75"
          className="text-vph-bg opacity-35 transition-opacity duration-200 group-hover:opacity-60"
        />

        {/* Right angled open-book folio page */}
        <path
          d="M35.5 7.5 L27.8 9.8 L21.4 27.5 L21.4 35 L24.2 35 Z"
          className="fill-vph-ink transition-transform duration-200 ease-out group-hover:translate-x-[1px]"
        />
        {/* Crisp inner page bevel highlight */}
        <path
          d="M32.4 8.6 L24.8 31.2"
          stroke="currentColor"
          strokeWidth="0.75"
          className="text-vph-bg opacity-35 transition-opacity duration-200 group-hover:opacity-60"
        />

        {/* Subtle vertical light anchor & sharp central spine prism */}
        <line
          x1="20"
          y1="7"
          x2="20"
          y2="30"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="2 3"
          className="text-vph-accent opacity-0 transition-opacity duration-200 group-hover:opacity-80"
        />
        <path
          d="M20 32.5 L21.3 35.2 L20 37.2 L18.7 35.2 Z"
          className="fill-vph-accent transition-transform duration-200 ease-out group-hover:scale-110 origin-center"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif font-semibold uppercase text-vph-ink ${titleClass} transition-colors duration-200`}
          >
            VERITAS
          </span>
          <span
            className={`font-sans uppercase font-semibold text-vph-muted mt-0.5 ${subClass}`}
          >
            PUBLISHING HOUSE
          </span>
        </span>
      )}
    </span>
  );
};
