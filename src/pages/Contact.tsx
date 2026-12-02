import React from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { COMPANY_INFO, IMAGES } from '../data/company';

export const Contact: React.FC = () => {
  return (
    <div>
      <HeroSection
        eyebrow="Reach Out At"
        title="Contact Rudra Overseas"
        subtitle="Connect with our Kolkata head office and export merchandising desk for product catalogues, bespoke sampling, and international trade enquiries."
        image={IMAGES.kolkataHeritage}
        imageAlt="Kolkata heritage architecture near Rudra Overseas head office at 22 Strand Road"
      />

      <section className="py-16 sm:py-20 bg-[#E3D7C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Contact Details & Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#6E0D0D] p-5 sm:p-8 space-y-6 shadow-[0_10px_28px_-14px_rgba(28,25,23,0.12)] flex-1">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E0D0D] mb-1">
                  Head Office
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#0F0D0C]">
                  {COMPANY_INFO.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm font-semibold text-[#0F0D0C]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" strokeWidth={2} />
                  <address className="not-italic leading-relaxed text-[#0F0D0C]">
                    {COMPANY_INFO.contact.addressLine1}
                    <br />
                    {COMPANY_INFO.contact.addressLine2}
                    <br />
                    {COMPANY_INFO.contact.cityStatePin}
                    <br />
                    {COMPANY_INFO.contact.country}
                  </address>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#C8BFB0]/50">
                  <Phone className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" strokeWidth={2} />
                  <div className="space-y-1.5">
                    {COMPANY_INFO.contact.phones.map((phone) => (
                      <div key={phone.display}>
                        <a
                          href={phone.href}
                          className="font-bold text-[#0F0D0C] hover:text-[#6E0D0D] transition-colors tabular-nums"
                        >
                          {phone.display}
                        </a>
                        <span className="block text-xs font-bold text-[#4F0808]">{phone.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#C8BFB0]/50">
                  <Mail className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" strokeWidth={2} />
                  <div className="space-y-1">
                    {COMPANY_INFO.contact.emails.map((email) => (
                      <a
                        key={email.display}
                        href={email.href}
                        className="block font-bold text-[#0F0D0C] hover:text-[#6E0D0D] transition-colors break-all"
                      >
                        {email.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#C8BFB0]/50">
                  <Globe className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" strokeWidth={2} />
                  <div>
                    <p className="font-bold text-[#0F0D0C]">{COMPANY_INFO.contact.website}</p>
                    <p className="text-xs font-bold text-[#11100F] mt-1">
                      Branches: {COMPANY_INFO.branches.map((b) => b.city).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <WhatsAppButton
                  label="Message Us on WhatsApp"
                  className="w-full py-3"
                />
              </div>
            </div>

            {/* Social & Marketplace Presence */}
            <div className="bg-[#FAF5EC] border border-[#C8B89E] p-6 shadow-[0_6px_20px_-12px_rgba(28,25,23,0.08)]">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D] mb-3">
                Brand &amp; Marketplace Channels
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-[#0F0D0C]">
                {COMPANY_INFO.contact.platforms.map((platform, idx) => (
                  <React.Fragment key={platform}>
                    <span className="font-bold">{platform}</span>
                    {idx < COMPANY_INFO.contact.platforms.length - 1 && (
                      <span aria-hidden="true" className="text-[#6E0D0D] font-bold">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Kolkata Head Office Map */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#B3965E] p-5 sm:p-8 shadow-[0_10px_28px_-14px_rgba(28,25,23,0.12)] flex-1 flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E0D0D]">
                    Kolkata Head Office Map
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F0D0C] mt-1">
                    22 Strand Road, Near B.B.D. Bagh, Kolkata - 700001
                  </h2>
                </div>
                <a
                  href="https://maps.google.com/?q=22+Strand+Road+BBD+Bagh+Kolkata+700001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider text-[#6E0D0D] hover:underline whitespace-nowrap shrink-0"
                >
                  Open in Google Maps
                </a>
              </div>

              <div className="flex-1 min-h-[300px] sm:min-h-[380px] border border-[#B3965E]/70 bg-[#EDE6D8] p-1.5 overflow-hidden">
                <iframe
                  title="Rudra Overseas Head Office Location — 22 Strand Road, B.B.D. Bagh, Kolkata"
                  src="https://maps.google.com/maps?q=22%20Strand%20Road%20BBD%20Bagh%20Kolkata%20700001&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full min-h-[290px] sm:min-h-[370px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
