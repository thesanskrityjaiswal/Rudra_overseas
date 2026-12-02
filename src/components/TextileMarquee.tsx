import React from 'react';
import { CRAFT_TECHNIQUES, FABRIC_MATERIALS } from '../data/company';

const MARQUEE_ITEMS = [
  ...FABRIC_MATERIALS.map((f) => ({ label: f.name, kind: 'Organic Fiber' })),
  ...CRAFT_TECHNIQUES.map((c) => ({ label: c.name, kind: 'Artisan Craft' })),
];

export const TextileMarquee: React.FC = () => {
  return (
    <section
      aria-label="Organic Fibers and Artisan Crafts Ticker"
      className="marquee-wrapper overflow-hidden bg-[#211C19] text-[#FAF5EC] border-y border-[#B3965E]/45 py-3.5 select-none"
    >
      <div className="animate-marquee">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex items-center shrink-0"
          >
            {MARQUEE_ITEMS.map((item, idx) => (
              <div
                key={`${dupIndex}-${item.label}-${idx}`}
                className="flex items-center gap-6 px-5 sm:px-7 whitespace-nowrap"
              >
                <span className="font-serif italic font-bold text-lg sm:text-xl tracking-wide text-[#FFE8B8]">
                  {item.label}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  {item.kind}
                </span>
                <span aria-hidden="true" className="text-[#FFE8B8] text-xs font-bold">
                  ◆
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
