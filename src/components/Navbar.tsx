import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

const PRIMARY_LINKS = [
  { to: '/', label: 'Introduction' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/factory-details', label: 'Factory Details' },
  { to: '/extra-services', label: 'Extra Services' },
];

const MOBILE_ALL_LINKS = [
  { to: '/', label: 'Introduction' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/factory-details', label: 'Factory Details' },
  { to: '/extra-services', label: 'Extra Services' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FAF5EC]/95 backdrop-blur-md border-[#B3965E]/50 shadow-[0_6px_24px_-12px_rgba(28,25,23,0.16)]'
          : 'bg-[#EDE6D8]/95 backdrop-blur-sm border-[#C8B89E]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark + RO monogram */}
        <Link
          to="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E0D0D]"
          aria-label="Rudra Overseas Home"
        >
          <BrandLogo size="sm" />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#6E0D0D]'
                    : 'text-[#0F0D0C] hover:text-[#6E0D0D]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#6E0D0D]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wider uppercase bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E0D0D]"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1917] hover:text-[#6E0D0D] focus-visible:outline-2 focus-visible:outline-[#6E0D0D] cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="lg:hidden bg-[#FAF5EC] border-t border-[#C8B89E]/75 px-4 sm:px-6 shadow-lg"
          >
            <div className="py-4 space-y-1 max-h-[75vh] overflow-y-auto overscroll-contain">
              {MOBILE_ALL_LINKS.filter((item) => item.to !== '/contact').map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] py-2.5 px-2 text-sm font-bold border-b border-[#C8BFB0]/40 transition-colors ${
                      isActive
                        ? 'text-[#6E0D0D]'
                        : 'text-[#0F0D0C] hover:text-[#6E0D0D]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 pb-1">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full min-h-[44px] px-5 py-3 text-xs font-bold tracking-wider uppercase bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
