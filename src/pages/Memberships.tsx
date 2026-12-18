import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  FileCheck2,
  Palette,
  PenTool,
  Plane,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { TextileMarquee } from '../components/TextileMarquee';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { IMAGES } from '../data/company';

const EXTRA_SERVICES = [
  {
    id: 'azo-pcp-free',
    step: '01',
    tag: 'Safety Standard',
    Icon: ShieldCheck,
    title: '100% AZO & PCP Free Products',
    body: 'All our products are 100% free from AZO and PCP.',
  },
  {
    id: 'door-to-door',
    step: '02',
    tag: 'Global Delivery',
    Icon: Truck,
    title: 'Door-to-Door Services',
    body: 'We provide complete door-to-door delivery services.',
  },
  {
    id: 'forwarding-agent',
    step: '03',
    tag: 'Customs & Dispatch',
    Icon: FileCheck2,
    title: 'Dedicated Forwarding Agent',
    body: 'We have our own dedicated forwarding agent.',
  },
  {
    id: 'air-and-sea',
    step: '04',
    tag: 'International Freight',
    Icon: Plane,
    title: 'Air & Sea Shipment Facility',
    body: 'We offer facilities for both air and sea shipments.',
  },
  {
    id: 'exclusive-designers',
    step: '05',
    tag: 'Bespoke Studio',
    Icon: Palette,
    title: 'Exclusive In-House Design Team',
    body: 'We have an in-house team of designers who can create exclusive products tailored for you.',
  },
  {
    id: 'customer-designs',
    step: '06',
    tag: 'Custom Development',
    Icon: PenTool,
    title: 'Customer Designs Welcome',
    body: 'Customer designs and custom specifications are most welcome.',
  },
];

const COUNCIL_LIST = [
  {
    id: 'texprocil',
    step: '01',
    acronym: 'TEXPROCIL',
    fullForm: 'The Cotton Textiles Export Promotion Council',
  },
  {
    id: 'srtepc',
    step: '02',
    acronym: 'SRTEPC',
    fullForm: 'The Synthetic & Rayon Textiles Export Promotion Council',
  },
  {
    id: 'epch',
    step: '03',
    acronym: 'EPCH',
    fullForm: 'Export Promotion Council for Handicrafts',
  },
  {
    id: 'igcc',
    step: '04',
    acronym: 'IGCC',
    fullForm: 'Indo-German Chamber of Commerce',
  },
];

export const Memberships: React.FC = () => {
  return (
    <div>
      <HeroSection
        eyebrow="Trade Support & Accredited Councils"
        title="Extra Services"
        subtitle="End-to-end export services—from AZO & PCP free production, bespoke design development, and dedicated air and sea logistics to accredited council memberships."
        image={IMAGES.juteCanvasBags}
        imageAlt="Sustainable Indian jute bags and organic export carryalls prepared for international dispatch"
      />

      {/* Oxblood Maroon Highlights Strip */}
      <section className="bg-[#6E0D0D] text-white border-b border-[#B3965E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#FFE8B8]/35">
            <a
              href="#services"
              className="group flex items-center justify-between gap-4 pb-3.5 md:pb-0 md:pr-6 py-1 focus-visible:outline-2 focus-visible:outline-white"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                  Part 01 · End-to-End Export Support
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-[#FFE8B8] transition-colors">
                  6 Value-Added Services &amp; Logistics
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#FFE8B8] shrink-0 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#councils"
              className="group flex items-center justify-between gap-4 pt-3.5 md:pt-0 md:pl-8 py-1 focus-visible:outline-2 focus-visible:outline-white"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                  Part 02 · Export Accreditations
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-[#FFE8B8] transition-colors">
                  TEXPROCIL · SRTEPC · EPCH · IGCC
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#FFE8B8] shrink-0 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: Services */}
      <section id="services" className="scroll-mt-24 py-12 sm:py-20 bg-[#EDE6D8] border-b border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="01 · Services"
              title="Comprehensive Export & Design Services"
              subtitle="Every shipment is backed by chemical-free safety, dedicated forwarding, flexible global freight, and custom product creation."
              framed
            />
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAF5EC] border border-[#B3965E]/60 text-xs font-bold uppercase tracking-[0.14em] text-[#6E0D0D] self-start md:self-auto shrink-0">
              <Sparkles className="w-4 h-4" strokeWidth={2} />
              <span>6 Core Buyer Facilities</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {EXTRA_SERVICES.map(({ id, step, tag, Icon, title, body }, idx) => (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#FAF5EC] border border-[#C8B89E] border-t-3 border-t-[#6E0D0D] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_8px_24px_-12px_rgba(28,25,23,0.12)] hover:shadow-[0_18px_36px_-14px_rgba(28,25,23,0.2)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-11 h-11 bg-[#6E0D0D] text-[#FFE8B8] border border-[#B3965E]/50 shadow-xs">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </span>
                    <span className="font-serif italic font-bold text-2xl text-[#6E0D0D] tabular-nums">
                      {step}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6E0D0D] mb-1.5">
                      {tag}
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-[#0F0D0C] leading-snug">
                      {title}
                    </h3>
                  </div>
                </div>

                <p className="pt-4 border-t border-[#C8B89E]/70 text-sm sm:text-[15px] font-semibold leading-relaxed text-[#0F0D0C]">
                  {body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Moving Botanical Fabrics & Artisan Crafts Ribbon */}
      <TextileMarquee />

      {/* Section 2: Memberships / Councils (Acronyms & Full Forms Only) */}
      <section id="councils" className="scroll-mt-24 py-12 sm:py-20 bg-[#E3D7C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="02 · Council Memberships"
            title="We Are Members of the Following Councils"
            framed
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7">
            {COUNCIL_LIST.map((council, idx) => (
              <motion.article
                key={council.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden bg-[#211C19] text-white border border-[#B3965E]/60 border-l-4 border-l-[#B3965E] p-5 sm:p-8 shadow-[0_12px_30px_-14px_rgba(28,25,23,0.38)] hover:-translate-y-1 hover:border-[#FFE8B8] transition-all duration-300"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#6E0D0D]/40 blur-2xl"
                />

                <div className="relative flex items-center justify-between gap-3 mb-4">
                  <span className="font-serif italic font-bold text-xl text-[#FFE8B8] tabular-nums">
                    {council.step}
                  </span>
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#6E0D0D] border border-[#B3965E]/60 text-[#FFE8B8]">
                    <Award className="w-4 h-4" strokeWidth={2} />
                  </span>
                </div>

                <h3 className="relative font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {council.acronym}
                </h3>

                <p className="relative mt-2.5 text-base sm:text-lg font-bold text-[#FFE8B8] leading-snug">
                  {council.fullForm}
                </p>
              </motion.article>
            ))}
          </div>

          {/* Trade & Custom Design Callout Banner */}
          <div className="mt-10 sm:mt-14 relative overflow-hidden bg-[#6E0D0D] text-white border border-[#B3965E]/45 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_18px_40px_-16px_rgba(28,25,23,0.4)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFE8B8]">
                Custom Designs &amp; Global Freight
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Need Custom Product Development or Door-to-Door Service?
              </h2>
              <p className="text-sm font-semibold text-white">
                Share your designs with our Kolkata team for AZO &amp; PCP free production and air or sea shipment worldwide.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-xs font-bold uppercase tracking-wider bg-[#FAF5EC] text-[#0F0D0C] hover:bg-[#F3E9D6] transition-colors whitespace-nowrap shadow-md"
              >
                <span>Contact Export Desk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="subtle"
                className="py-3.5 px-5 min-h-[44px] justify-center uppercase tracking-wider"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
