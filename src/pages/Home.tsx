import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { VideoHero } from '../components/VideoHero';
import { SectionHeading } from '../components/SectionHeading';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { TextileMarquee } from '../components/TextileMarquee';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { COMPANY_INFO, FABRIC_MATERIALS, IMAGES, MEMBERSHIPS } from '../data/company';
import { PRODUCTS } from '../data/products';

const SHOWCASE_IDS = new Set([
  'scarves-style-01',
  'jute-bags-style-01',
  'beach-mats-style-01',
  'scrunchies-style-01',
  'bandanas-style-01',
  'beach-wear-style-01',
  'scarves-style-02',
  'jute-bags-style-02',
  'bandanas-style-02',
]);

export const Home: React.FC = () => {
  const showcaseProducts = PRODUCTS.filter((p) => SHOWCASE_IDS.has(p.id));

  return (
    <div>
      {/* B. Cinematic Hero Section (Video with Atelier Fallback) */}
      <VideoHero />

      {/* B2. Heritage & Export Credentials Strip */}
      <section id="heritage-strip" className="bg-[#6E0D0D] text-[#FAF5EC] border-y border-[#B3965E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:divide-x md:divide-[#FFE8B8]/35">
            <div className="md:pr-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                Parent Heritage
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl font-bold text-white">
                Since {COMPANY_INFO.parentEstablished} · Bhagwati Group
              </p>
            </div>
            <div className="md:px-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                Global Reach
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl font-bold text-white">
                India &amp; Denmark Offices
              </p>
            </div>
            <div className="md:pl-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                Export Councils
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl font-bold text-white">
                TEXPROCIL · SRTEPC · EPCH · IGCC
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Company Introduction */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#EDE6D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              <div>
                <SectionHeading
                  eyebrow={`Presented by ${COMPANY_INFO.presentedBy} · Since ${COMPANY_INFO.parentEstablished}`}
                  title="Rooted in Heritage, Built for Global Trade"
                  framed
                />

                <div className="mt-8 space-y-4 text-base font-semibold leading-relaxed text-[#0F0D0C] max-w-2xl">
                  {COMPANY_INFO.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#C8B89E] flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#6E0D0D] hover:text-[#4F0808] transition-colors"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
                <Link
                  to="/extra-services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0F0D0C] hover:text-[#6E0D0D] transition-colors"
                >
                  <span>View Extra Services</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.38, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex items-center"
            >
              <div className="w-full border border-[#B3965E]/70 p-2.5 sm:p-3 bg-[#FAF5EC] shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)]">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#1C1917]">
                  <ResilientImage
                    src={IMAGES.motherTeresa}
                    fallbackSrc={IMAGES.kolkataHeritage}
                    alt="Mother Teresa in Kolkata, inspiring Rudra Overseas' heritage of compassion and integrity"
                    className="w-full h-full object-cover object-top"
                    containerClassName="w-full h-full"
                  />
                </div>
                <p className="pt-3 pb-1 px-1 font-serif italic font-bold text-sm sm:text-base text-[#6E0D0D] text-center">
                  “City of Mother Teresa — Kolkata, Home of Rudra Overseas”
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. Featured Products */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#E3D7C3] border-y border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Export Catalogue Preview"
              title="Crafted Apparel, Scarves & Natural Carryalls"
              subtitle="Explore our six signature export categories: Scarves, Jute Bags, Beach Mats, Scrunchies, Bandanas, and Beach Wear."
            />
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider bg-[#1C1917] text-white hover:bg-[#6E0D0D] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>

          <FeaturedCarousel products={showcaseProducts} />
        </div>
      </section>

      {/* D2. Moving Organic Fibers & Craft Techniques Ribbon */}
      <TextileMarquee />

      {/* E. Sustainability Highlights ("The Green Thread") */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#211C19] text-[#FAF5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[340px] border border-[#B3965E]/55 bg-[#2B2420] p-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)]">
                <ResilientImage
                  src={IMAGES.botanicalFibers}
                  alt="100% organic cotton, flax linen, bamboo, rose petals, and eucalyptus botanical fibers"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full min-h-[220px] sm:min-h-[320px]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <SectionHeading
                  eyebrow="Sustainability & Material Integrity"
                  title="The Green Thread"
                  subtitle={COMPANY_INFO.sustainability.statement}
                  dark
                />

                <div className="mt-6 inline-block px-4 py-2 bg-[#6E0D0D] border border-[#B3965E]/55 text-white text-xs font-bold tracking-wider uppercase">
                  {COMPANY_INFO.sustainability.chemicalStatement}
                </div>

                <ul className="mt-7 space-y-3">
                  {COMPANY_INFO.sustainability.pillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="flex items-start gap-3 text-sm sm:text-base font-semibold text-white"
                    >
                      <Check className="w-4 h-4 text-[#FFE8B8] shrink-0 mt-1" strokeWidth={2.5} />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#B3965E]/35">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFE8B8] mb-3">
                  13 Natural &amp; Botanical Fabrics
                </p>
                <p className="text-sm font-semibold leading-relaxed text-white">
                  {FABRIC_MATERIALS.map((f) => f.name).join(' · ')}
                </p>
                <Link
                  to="/products"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FFE8B8] hover:text-white transition-colors"
                >
                  <span>Explore Product Collections</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Manufacturing & Facilities Highlights */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#EDE6D8] border-t border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Manufacturing & Global Logistics"
                title="Thoughtful Craftsmanship, Door-to-Door Reliability"
                subtitle={COMPANY_INFO.feelTheDifference.body}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {[
                  {
                    Icon: ShieldCheck,
                    title: '100% AZO & PCP Free',
                    body: 'Skin-friendly, chemical-free production adhering to strict international textile safety benchmarks.',
                  },
                  {
                    Icon: Truck,
                    title: 'Door-to-Door Export',
                    body: 'Associated with our own forwarding agents for dependable international dispatch and customs coordination.',
                  },
                  {
                    Icon: Leaf,
                    title: 'Hand-Operated Precision',
                    body: 'Skilled artisans working with best-quality hand-operated machines that preserve natural fabric comfort.',
                  },
                  {
                    Icon: Globe,
                    title: 'Council Memberships',
                    body: `Member of ${MEMBERSHIPS.map((m) => m.acronym).join(', ')}.`,
                  },
                ].map(({ Icon, title, body }, idx) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="p-5 bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#6E0D0D] hover:-translate-y-0.5 hover:shadow-md transition-all space-y-2"
                  >
                    <Icon className="w-5 h-5 text-[#6E0D0D]" strokeWidth={2} />
                    <h3 className="font-serif text-xl font-bold text-[#0F0D0C]">{title}</h3>
                    <p className="text-xs sm:text-sm font-semibold leading-relaxed text-[#11100F]">{body}</p>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/factory-details"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#6E0D0D] hover:text-[#4F0808] transition-colors"
                >
                  <span>Explore Factory Details &amp; Quality Assurance</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#B3965E]/70 bg-[#FAF5EC] p-2.5 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.14)]">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.manufacturingFloor}
                    alt="Rudra Overseas ethical garment manufacturing floor and artisan quality assurance"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Final CTA */}
      <section className="py-16 sm:py-20 bg-[#6E0D0D] text-[#FAF5EC] border-t border-[#B3965E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFE8B8] mb-3">
              International Trade &amp; Bespoke Sourcing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Partner with Rudra Overseas for Sustainable Indian Textiles
            </h2>
            <p className="mt-3 text-base font-semibold text-white leading-relaxed">
              Connect directly with our Kolkata export desk for custom sampling, fabric swatches, and wholesale garment specifications.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold text-[#FFE8B8] tabular-nums">
              {COMPANY_INFO.contact.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="hover:text-white transition-colors underline underline-offset-4 decoration-[#FFE8B8]/60"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto shrink-0">
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#FAF5EC] text-[#0F0D0C] hover:bg-[#F3E9D6] transition-colors whitespace-nowrap"
            >
              Browse Catalogue
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider border border-white/80 text-white hover:bg-white/15 transition-colors whitespace-nowrap"
            >
              Contact Export Desk
            </Link>
            <WhatsAppButton
              label="WhatsApp Enquiry"
              variant="subtle"
              className="py-3.5 px-6 uppercase tracking-wider justify-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
