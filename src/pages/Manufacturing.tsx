import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe,
  ShieldCheck,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { TextileMarquee } from '../components/TextileMarquee';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { COMPANY_INFO, IMAGES } from '../data/company';

const FACILITY_ICONS = [ShieldCheck, Globe, Truck];

interface FactoryPhoto {
  id: string;
  step: string;
  title: string;
  stage: string;
  image: string;
  fallback: string;
  alt: string;
}

const FACTORY_GALLERY: FactoryPhoto[] = [
  {
    id: 'printing-tables',
    step: '01',
    title: 'Printing Tables',
    stage: 'Hand-Screen Printing Floor',
    image: '/src/assets/images/Printing%20tables.png',
    fallback: IMAGES.blockBatikPrint,
    alt: 'Long flatbed textile printing tables at Rudra Overseas Kolkata factory',
  },
  {
    id: 'automatic-screen-making-plant',
    step: '02',
    title: 'Automatic Screen Making Plant',
    stage: 'Screen Exposure & Tooling',
    image: '/src/assets/images/Automatic%20screen%20making%20plant.jpeg',
    fallback: IMAGES.embroideryLoom,
    alt: 'Automatic screen making plant and floral stencil film exposure bed at Rudra Overseas',
  },
  {
    id: 'digital-printing',
    step: '03',
    title: 'Digital Printing',
    stage: 'Precision Digital Print Unit',
    image: '/src/assets/images/Digital%20printing.jpeg',
    fallback: IMAGES.scarvesApparel,
    alt: 'Digital textile printing machine and operator inside the Rudra Overseas Kolkata unit',
  },
  {
    id: 'our-designers-team',
    step: '04',
    title: 'Our Designers Team',
    stage: 'Print & Pattern Studio',
    image: '/src/assets/images/Our%20designers%20team.jpeg',
    fallback: IMAGES.heroAtelier,
    alt: 'Rudra Overseas designers team working on textile prints at studio workstations',
  },
  {
    id: 'our-checking-department',
    step: '05',
    title: 'Our Checking Department',
    stage: 'Quality Control & Inspection',
    image: '/src/assets/images/Our%20Checking%20department.jpeg',
    fallback: IMAGES.manufacturingFloor,
    alt: 'Rudra Overseas checking department inspecting finished garments and quality records',
  },
];

export const Manufacturing: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex !== null ? FACTORY_GALLERY[activeIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + FACTORY_GALLERY.length) % FACTORY_GALLERY.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % FACTORY_GALLERY.length);
  };

  return (
    <div>
      <HeroSection
        eyebrow="Kolkata Head Office & Factory"
        title="Factory Details"
        subtitle="Combining Kolkata's artisan workmanship and hand-operated finishing precision with dedicated forwarding and door-to-door international delivery."
        image={IMAGES.embroideryLoom}
        imageAlt="Intricate artisan embroidery loom and textile craftsmanship at Rudra Overseas Kolkata"
      />

      {/* Core Facilities Strip */}
      <section className="py-12 sm:py-18 bg-[#6E0D0D] text-[#FAF5EC] border-b border-[#B3965E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Facilities"
            title="Verified Trade & Safety Commitments"
            dark
            className="mb-8 sm:mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {COMPANY_INFO.facilities.map((facility, idx) => {
              const Icon = FACILITY_ICONS[idx % FACILITY_ICONS.length];
              return (
                <motion.div
                  key={facility}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="p-5 sm:p-7 bg-[#FAF5EC] border border-[#B3965E]/50 border-t-2 border-t-[#B3965E] shadow-[0_12px_28px_-12px_rgba(0,0,0,0.3)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-6 h-6 text-[#6E0D0D]" strokeWidth={2} />
                    <span className="font-serif italic font-bold text-lg text-[#6E0D0D] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="font-serif text-2xl font-bold text-[#0F0D0C] leading-snug">
                    {facility}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <TextileMarquee />

      {/* Inside Our Kolkata Factory — 5-Photo Editorial Gallery */}
      <section className="py-12 sm:py-20 bg-[#E3D7C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Production Floor Tour"
              title="Inside Our Kolkata Facility"
              subtitle="From hand-screen printing tables, automatic screen making, and digital printing to our designers team and checking department."
              framed
            />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D] sm:whitespace-nowrap">
              Tap any photo to inspect full view
            </span>
          </div>

          {/* Row 1: Featured 2-Column Editorial Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {FACTORY_GALLERY.slice(0, 2).map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FAF5EC] border border-[#C8B89E] hover:border-[#6E0D0D]/70 shadow-[0_8px_24px_-12px_rgba(28,25,23,0.12)] hover:shadow-[0_18px_36px_-14px_rgba(28,25,23,0.18)] transition-all duration-300 p-2.5 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="group relative aspect-[4/5] w-full overflow-hidden bg-[#1C1917]/5 cursor-zoom-in block text-left focus-visible:outline-2 focus-visible:outline-[#6E0D0D]"
                >
                  <ResilientImage
                    src={item.image}
                    fallbackSrc={item.fallback}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    containerClassName="w-full h-full"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1C1917]/85 text-white text-[11px] font-bold tracking-wide opacity-90 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5 text-[#FFE8B8]" strokeWidth={2} />
                    <span>View</span>
                  </span>
                </button>

                <div className="px-2 sm:px-2.5 pt-3.5 sm:pt-4 pb-2 flex flex-wrap items-baseline justify-between gap-2 sm:gap-4">
                  <div className="flex items-baseline gap-2.5 sm:gap-3">
                    <span className="font-serif text-lg sm:text-xl italic font-bold text-[#6E0D0D] tabular-nums">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F0D0C]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4F0808] sm:whitespace-nowrap">
                    {item.stage}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Row 2: Balanced 3-Column Facility Trio */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FACTORY_GALLERY.slice(2).map((item, offsetIdx) => {
              const globalIdx = offsetIdx + 2;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.3,
                    delay: offsetIdx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#FAF5EC] border border-[#C8B89E] hover:border-[#6E0D0D]/70 shadow-[0_8px_24px_-12px_rgba(28,25,23,0.12)] hover:shadow-[0_18px_36px_-14px_rgba(28,25,23,0.18)] transition-all duration-300 p-2.5 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(globalIdx)}
                    aria-label={`Inspect ${item.title}`}
                    className="group relative aspect-[4/5] w-full overflow-hidden bg-[#1C1917]/5 cursor-zoom-in block text-left focus-visible:outline-2 focus-visible:outline-[#6E0D0D]"
                  >
                    <ResilientImage
                      src={item.image}
                      fallbackSrc={item.fallback}
                      alt={item.alt}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      containerClassName="w-full h-full"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1C1917]/85 text-white text-[11px] font-bold tracking-wide opacity-90 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5 text-[#FFE8B8]" strokeWidth={2} />
                      <span>View</span>
                    </span>
                  </button>

                  <div className="px-2.5 pt-4 pb-2 space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif text-lg italic font-bold text-[#6E0D0D] tabular-nums">
                        {item.step}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-[#0F0D0C]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4F0808]">
                      {item.stage}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Atelier Storytelling */}
      <section className="py-12 sm:py-20 bg-[#EDE6D8] border-y border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="border border-[#B3965E]/70 bg-[#FAF5EC] p-3 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)]">
                <div className="w-full aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.accessoriesMenswear}
                    alt="Precision finished natural textiles and woven accessories at Rudra Overseas Kolkata"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <SectionHeading
                  eyebrow="Labour & Technology"
                  title="Hand-Operated Precision & Ethical Care"
                />
                <p className="mt-5 text-base font-semibold leading-relaxed text-[#0F0D0C]">
                  {COMPANY_INFO.feelTheDifference.body}
                </p>
                <p className="mt-4 text-base font-semibold leading-relaxed text-[#0F0D0C]">
                  Operating from our head office and factory in Kolkata, our teams coordinate bespoke sampling, natural dyeing, printing, embroidery, and final export inspection under one accountable standard.
                </p>
              </div>

              <div className="p-6 bg-[#FAF5EC] border border-[#C8B89E] space-y-3 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                  Chemical &amp; Quality Standard
                </p>
                <div className="flex items-start gap-2.5 text-sm font-bold text-[#0F0D0C]">
                  <CheckCircle2 className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-0.5" strokeWidth={2.25} />
                  <span>{COMPANY_INFO.sustainability.chemicalStatement}</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm font-bold text-[#0F0D0C]">
                  <CheckCircle2 className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-0.5" strokeWidth={2.25} />
                  <span>Direct association with forwarding agents for door-to-door dispatch.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 USP Pillars (from PDF Company's USP Wheel) */}
      <section className="py-12 sm:py-20 bg-[#211C19] text-[#FAF5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Company's USP"
            title="Eight Pillars of Our Export Ecosystem"
            subtitle="Every shipment balances sourcing integrity, bespoke design, ethical compliance, and reliable international logistics."
            dark
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_INFO.uspPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.28, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#2B2420] border border-[#B3965E]/35 border-t-2 border-t-[#B3965E] p-6 flex flex-col justify-between shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)] hover:border-[#F6DFB0]/70 transition-all"
              >
                <div>
                  <span className="text-xs font-bold tracking-[0.16em] text-[#FFE8B8] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-semibold leading-relaxed text-white">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Link & Trade Enquiry */}
      <section className="py-12 sm:py-20 bg-[#EDE6D8] border-t border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="border border-[#B3965E]/70 bg-[#FAF5EC] p-2.5 sm:p-3 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)]">
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={IMAGES.blockBatikPrint}
                  alt="Hand block printing on organic unbleached cotton cloth"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Bespoke & Private Label"
              title="Ready to Develop Your Next Collection?"
              subtitle="Share your tech packs, fabric preferences, or target market requirements with our merchandising team in Kolkata."
            />
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <WhatsAppButton
                productName="Custom Manufacturing & Private Label Enquiry"
                label="Discuss Production on WhatsApp"
                className="min-h-[44px] justify-center"
              />
              <Link
                to="/extra-services"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs font-bold uppercase tracking-wider border border-[#0F0D0C]/45 text-[#0F0D0C] hover:border-[#6E0D0D] hover:text-[#6E0D0D] transition-colors"
              >
                <span>View Extra Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full-View Factory Photo Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#1C1917]/90 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[92vh] overflow-y-auto bg-[#FAF5EC] border border-[#C8B89E] p-3.5 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center bg-[#1C1917] text-[#FAF5EC] hover:bg-[#6E0D0D] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-[#E3D7C3]/65 border border-[#C8B89E]/80 flex items-center justify-center overflow-hidden max-h-[68vh] sm:max-h-[75vh]">
                <ResilientImage
                  src={activePhoto.image}
                  fallbackSrc={activePhoto.fallback}
                  alt={activePhoto.alt}
                  className="max-h-[66vh] sm:max-h-[73vh] w-auto max-w-full object-contain mx-auto"
                  containerClassName="w-full flex items-center justify-center"
                />

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous factory photo"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#1C1917]/80 text-[#FAF5EC] hover:bg-[#6E0D0D] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next factory photo"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#1C1917]/80 text-[#FAF5EC] hover:bg-[#6E0D0D] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-baseline gap-2.5 sm:gap-3">
                  <span className="font-serif text-lg sm:text-xl italic font-bold text-[#6E0D0D] tabular-nums">
                    {activePhoto.step}
                  </span>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#0F0D0C]">
                      {activePhoto.title}
                    </h4>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4F0808]">
                      {activePhoto.stage}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0F0D0C] tabular-nums">
                  {(activeIndex ?? 0) + 1} / {FACTORY_GALLERY.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

