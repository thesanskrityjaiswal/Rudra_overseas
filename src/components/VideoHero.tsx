import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/company';

interface VideoHeroProps {
  videoSrc?: string;
}

export const VideoHero: React.FC<VideoHeroProps> = ({
  videoSrc = '/assets/videos/Home_page_video.mp4',
}) => {
  return (
    <section
      aria-label="Rudra Overseas Hero"
      className="relative w-full min-h-[68vh] sm:min-h-[78vh] lg:min-h-[86vh] flex items-end overflow-hidden bg-[#1C1917]"
    >
      {/* Clear Full-Bleed Background Video Only */}
      <div className="absolute inset-0">
        <video
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />

        {/* Subtle bottom-only gradient behind headline so video stays crystal clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#14110F]/75 via-[#14110F]/30 to-transparent"
        />
      </div>

      {/* Hero Editorial Foreground */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.35rem] font-bold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] leading-[1.05]">
            RUDRA OVERSEAS
          </h1>

          <p className="mt-3 sm:mt-4 font-serif italic font-bold text-lg sm:text-2xl md:text-[1.75rem] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] leading-snug max-w-2xl">
            “{COMPANY_INFO.tagline}”
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
