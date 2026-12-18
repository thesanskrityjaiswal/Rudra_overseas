import React from 'react';
import { FabricMaterial } from '../data/company';

interface FabricSwatchCardProps {
  fabric: FabricMaterial;
  active?: boolean;
  dark?: boolean;
  count?: number;
  onClick?: () => void;
}

export const FabricSwatchCard: React.FC<FabricSwatchCardProps> = ({
  fabric,
  active = false,
  dark = false,
  count,
  onClick,
}) => {
  const patternId = `weave-${fabric.id}-${dark ? 'd' : 'l'}`;

  const content = (
    <div className="flex items-start gap-3.5 text-left w-full">
      {/* Tactile Woven Textile Swatch */}
      <div
        aria-hidden="true"
        className={`relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 overflow-hidden border transition-transform duration-200 ${
          active
            ? 'border-[#6E0D0D] ring-1 ring-[#6E0D0D] scale-[1.03]'
            : dark
              ? 'border-[#FFE8B8]/40'
              : 'border-[#B3965E]/70'
        }`}
        style={{ backgroundColor: fabric.swatchColor }}
      >
        <svg className="w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id={patternId} width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 0 2 L 8 2 M 0 6 L 8 6 M 2 0 L 2 8 M 6 0 L 6 8"
                stroke="#FAF5EC"
                strokeWidth="0.7"
                fill="none"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      {/* Fabric Title & Origin */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            className={`font-serif text-lg sm:text-xl font-bold leading-tight truncate ${
              dark
                ? active
                  ? 'text-[#FFE8B8]'
                  : 'text-white'
                : active
                  ? 'text-[#6E0D0D]'
                  : 'text-[#0F0D0C]'
            }`}
          >
            {fabric.name}
          </h3>
          {typeof count === 'number' && (
            <span
              className={`text-xs font-bold tabular-nums shrink-0 ${
                dark ? 'text-[#FFE8B8]' : 'text-[#6E0D0D]'
              }`}
            >
              {count}
            </span>
          )}
        </div>

        <p
          className={`mt-0.5 text-xs font-bold tracking-wide truncate ${
            dark ? 'text-[#FFE8B8]' : 'text-[#6E0D0D]'
          }`}
        >
          {fabric.originType}
        </p>

        <p
          className={`mt-1 text-xs font-semibold leading-snug line-clamp-2 ${
            dark ? 'text-[#F3E9D6]' : 'text-[#11100F]'
          }`}
        >
          {fabric.weaveStyle}
        </p>
      </div>
    </div>
  );

  const cardClasses = dark
    ? `w-full p-3.5 border transition-all duration-200 ${
        active
          ? 'bg-[#362C26] border-[#FFE8B8] shadow-md'
          : 'bg-[#2B2420] border-[#B3965E]/35 hover:border-[#FFE8B8]/70 hover:bg-[#322A25]'
      }`
    : `w-full p-3.5 border transition-all duration-200 ${
        active
          ? 'bg-[#FAF5EC] border-[#6E0D0D] ring-1 ring-[#6E0D0D]/40 shadow-[0_10px_24px_-12px_rgba(110,13,13,0.28)]'
          : 'bg-[#FAF5EC] border-[#C8B89E] hover:border-[#6E0D0D]/60 hover:-translate-y-0.5 shadow-[0_4px_14px_-8px_rgba(28,25,23,0.1)]'
      }`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`${cardClasses} cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6E0D0D]`}
      >
        {content}
      </button>
    );
  }

  return <div className={cardClasses}>{content}</div>;
};
