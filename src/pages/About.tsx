import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { ResilientImage } from '../components/ResilientImage';
import { COMPANY_INFO, IMAGES } from '../data/company';

export const About: React.FC = () => {
  return (
    <div>
      <HeroSection
        eyebrow={`About ${COMPANY_INFO.name}`}
        title="Legacy of Integrity, Guided by Compassion"
        subtitle="Established under the Bhagwati Group of Companies (since 1997), Rudra Overseas unites Kolkata's timeless textile craftsmanship with modern global export standards."
        image={IMAGES.heroAtelier}
        imageAlt="Artisans crafting organic cotton and handloom linen textiles at Rudra Overseas"
      />

      {/* Company Overview */}
      <section className="py-12 sm:py-20 bg-[#EDE6D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow={`${COMPANY_INFO.parentCompany} · Est. ${COMPANY_INFO.parentEstablished}`}
                title="Company Overview"
                framed
              />

              <div className="bg-[#FAF5EC] border border-[#C8B89E] border-l-4 border-l-[#6E0D0D] p-6 sm:p-8 space-y-4 text-base font-semibold leading-relaxed text-[#0F0D0C] shadow-[0_10px_28px_-14px_rgba(28,25,23,0.12)]">
                {COMPANY_INFO.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full max-w-md bg-[#FAF5EC] border border-[#B3965E]/70 p-6 sm:p-8 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)] flex flex-col items-center justify-center text-center">
                <div className="w-full aspect-square max-w-[300px] flex items-center justify-center p-4 bg-gradient-to-b from-[#FCF8F1] to-[#EFE5D5] border border-[#C8B89E]/70">
                  <ResilientImage
                    src={IMAGES.rudraSymbol}
                    alt="Rudra Overseas official RO monogram emblem"
                    className="w-full h-full object-contain"
                    containerClassName="w-full h-full"
                  />
                </div>
                <p className="mt-4 font-serif italic font-bold text-base text-[#6E0D0D]">
                  “{COMPANY_INFO.tagline}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="py-12 sm:py-20 bg-[#6E0D0D] text-[#FAF5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={COMPANY_INFO.secondaryTagline}
            title="Mission, Vision & Core Values"
            align="center"
            dark
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
            <div className="bg-[#FAF5EC] border border-[#B3965E]/50 border-l-4 border-l-[#B3965E] p-5 sm:p-8 space-y-3 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.3)]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E0D0D]">
                Mission
              </p>
              <p className="font-serif font-bold text-xl sm:text-2xl leading-relaxed text-[#0F0D0C]">
                “{COMPANY_INFO.mission}”
              </p>
            </div>

            <div className="bg-[#FAF5EC] border border-[#B3965E]/50 border-l-4 border-l-[#B3965E] p-5 sm:p-8 space-y-3 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.3)]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E0D0D]">
                Vision
              </p>
              <p className="font-serif font-bold text-xl sm:text-2xl leading-relaxed text-[#0F0D0C]">
                “{COMPANY_INFO.vision}”
              </p>
            </div>
          </div>

          <div className="mt-8 bg-[#211C19] border border-[#B3965E]/40 text-white p-7 sm:p-8 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.35)]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFE8B8] mb-6 text-center">
              Our Core Values
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {COMPANY_INFO.coreValues.map((val, idx) => (
                <div
                  key={val}
                  className={`p-3.5 sm:p-4 bg-[#2D2622] border border-[#B3965E]/30 text-center flex flex-col items-center justify-center gap-1.5 ${
                    idx === COMPANY_INFO.coreValues.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <span className="font-serif italic font-bold text-base sm:text-lg text-[#FFE8B8] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-base sm:text-lg font-bold text-white leading-snug">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feel The Difference */}
      <section className="py-12 sm:py-20 lg:py-24 bg-[#EDE6D8] border-t border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="border border-[#B3965E]/70 bg-[#FAF5EC] p-2.5 sm:p-3 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.feelDifference}
                    alt="Folded hand-operated organic cotton and handloom linen textiles"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow={COMPANY_INFO.feelTheDifference.label}
                title={COMPANY_INFO.feelTheDifference.title}
                framed
              />

              <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#0F0D0C]">
                {COMPANY_INFO.feelTheDifference.body}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors"
                >
                  <span>Explore Product Collections</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
                <Link
                  to="/factory-details"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-bold uppercase tracking-wider border border-[#0F0D0C]/45 text-[#0F0D0C] hover:border-[#6E0D0D] hover:text-[#6E0D0D] transition-colors"
                >
                  <span>Factory Details</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
