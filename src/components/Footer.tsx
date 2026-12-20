import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/company';
import { useCatalog } from '../context/CatalogContext';

const QUICK_LINKS = [
  { to: '/', label: 'Introduction' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/factory-details', label: 'Factory Details' },
  { to: '/extra-services', label: 'Extra Services' },
  { to: '/contact', label: 'Contact' },
];

export const Footer: React.FC = () => {
  const { categories } = useCatalog();
  return (
    <footer className="bg-[#1C1917] text-white border-t-2 border-[#B3965E]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Column 1: Company Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo size="md" inverted />
            </Link>
            <p className="font-serif italic font-bold text-lg text-[#FFE8B8]">
              “{COMPANY_INFO.tagline}”
            </p>
            <p className="text-sm font-semibold leading-relaxed text-[#FAF5EC] max-w-sm">
              Established under the Bhagwati Group of Companies (since 1997), Rudra Overseas exports 100% organic, AZO &amp; PCP free textiles and artisanal apparel from Kolkata to global markets.
            </p>
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFE8B8] mb-2.5">
                Marketplace &amp; Brand Presence
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-semibold text-white">
                {COMPANY_INFO.contact.platforms.map((platform, idx) => (
                  <span key={platform} className="inline-flex items-center gap-3">
                    <span>{platform}</span>
                    {idx < COMPANY_INFO.contact.platforms.length - 1 && (
                      <span aria-hidden="true" className="text-[#FFE8B8]">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="font-serif text-xl font-bold text-white">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2.5 text-sm font-semibold">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#FAF5EC] hover:text-[#FFE8B8] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4">
            <h3 className="font-serif text-xl font-bold text-white">
              Product Categories
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-sm font-semibold">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="text-[#FAF5EC] hover:text-[#FFE8B8] transition-colors inline-block py-0.5 leading-snug"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl font-bold text-white">
              Reach Out At
            </h3>
            <div className="space-y-3.5 text-sm font-semibold text-white">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FFE8B8] shrink-0 mt-1" strokeWidth={2} />
                <address className="not-italic leading-relaxed">
                  {COMPANY_INFO.contact.addressLine1}
                  <br />
                  {COMPANY_INFO.contact.addressLine2}
                  <br />
                  {COMPANY_INFO.contact.cityStatePin} {COMPANY_INFO.contact.country}
                </address>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#FFE8B8] shrink-0 mt-1" strokeWidth={2} />
                <div className="space-y-1">
                  {COMPANY_INFO.contact.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="block hover:text-[#FFE8B8] transition-colors tabular-nums"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#FFE8B8] shrink-0 mt-1" strokeWidth={2} />
                <div className="space-y-1">
                  {COMPANY_INFO.contact.emails.map((email) => (
                    <a
                      key={email.display}
                      href={email.href}
                      className="block hover:text-[#FFE8B8] transition-colors break-all"
                    >
                      {email.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-[#B3965E]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-semibold text-[#FAF5EC]">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} · Presented by{' '}
            {COMPANY_INFO.presentedBy} ({COMPANY_INFO.parentCompany}, Est.{' '}
            {COMPANY_INFO.parentEstablished})
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>Kolkata · Delhi · Noida · Mumbai · Denmark</p>
            <span aria-hidden="true" className="text-[#FFE8B8]/60">·</span>
            {/* <Link
              to="/admin"
              className="text-[#FFE8B8]/85 hover:text-[#FFE8B8] underline underline-offset-4 decoration-[#FFE8B8]/40 transition-colors"
            >
              Admin
            </Link> */}
          </div>
        </div>
      </div>
    </footer>
  );
};
