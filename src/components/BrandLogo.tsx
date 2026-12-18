import React from 'react';

interface BrandLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  showWordmark = true,
  size = 'md',
  className = '',
  inverted = false,
}) => {
  const iconDimensions =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-14 w-14' : 'h-10 w-10';

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 shrink-0 ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        {/* Upper-left sweeping flame/crest motif from PDF monogram */}
        <path
          d="M42 18C26 24 18 39 24 53C28 62 37 66 44 67C36 60 33 50 38 41C41 35 46 31 46 25C46 21 44 19 42 18Z"
          fill={inverted ? '#E6D6B8' : '#6E0D0D'}
        />
        <path
          d="M32 14C17 21 10 38 16 52C19 59 25 65 32 68C23 61 19 49 23 36C26 27 32 20 38 15C36 14 34 14 32 14Z"
          fill={inverted ? '#C8BFB0' : '#6E0D0D'}
          opacity="0.88"
        />

        {/* Intertwined Gold O ring */}
        <ellipse
          cx="44"
          cy="78"
          rx="18"
          ry="17"
          stroke="#B3965E"
          strokeWidth="5.5"
        />
        <ellipse
          cx="46"
          cy="78"
          rx="14"
          ry="15.5"
          stroke={inverted ? '#F5F3EE' : '#B3965E'}
          strokeWidth="1.5"
          opacity="0.65"
        />

        {/* Primary Serif R */}
        <path
          d="M44 33H67C82 33 91 41 91 52C91 63 82 70 68 71L95 99C99 103 105 105 111 105V108C100 109 92 106 85 98L59 71H53V98H60V101H41V98H47V36H41V33H44ZM53 38V66H65C76 66 83 61 83 52C83 43 76 38 65 38H53Z"
          fill={inverted ? '#F5F3EE' : '#6E0D0D'}
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-serif text-[1.05rem] sm:text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap ${
            inverted ? 'text-white' : 'text-[#0F0D0C]'
          }`}
        >
          Rudra Overseas
        </span>
      )}
    </span>
  );
};
