import React from 'react';
import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  children,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#1C1917] text-[#F5F3EE] border-b border-[#B3965E]/30">
      {/* Subtle Static Architectural Radial Glow (GPU-friendly on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_14%,rgba(110,13,13,0.34)_0%,transparent_48%),radial-gradient(circle_at_24%_92%,rgba(179,150,94,0.16)_0%,transparent_45%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-22">
        {image ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4 sm:space-y-5"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="w-6 sm:w-8 h-[2px] bg-[#FFE8B8] shrink-0" />
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                  {eyebrow}
                </p>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-tight text-white leading-[1.08]">
                {title}
              </h1>

              <p className="text-sm sm:text-lg font-semibold leading-relaxed text-white max-w-2xl">
                {subtitle}
              </p>

              {children && <div className="pt-2">{children}</div>}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="group p-2 border border-[#B3965E]/40 bg-[#292524]/80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]">
                <div className="aspect-[16/10] overflow-hidden bg-[#1C1917]">
                  <ResilientImage
                    src={image}
                    alt={imageAlt || title}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4 sm:space-y-5"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="w-6 sm:w-8 h-[2px] bg-[#FFE8B8] shrink-0" />
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                {eyebrow}
              </p>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-tight text-white leading-[1.08]">
              {title}
            </h1>
            <p className="text-sm sm:text-lg font-semibold leading-relaxed text-white max-w-2xl">
              {subtitle}
            </p>
            {children && <div className="pt-2">{children}</div>}
          </motion.div>
        )}
      </div>
    </section>
  );
};


