import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { Home } from './pages/Home';
import { CatalogProvider } from './context/CatalogContext';

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Products = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const Manufacturing = lazy(() =>
  import('./pages/Manufacturing').then((m) => ({ default: m.Manufacturing }))
);
const Memberships = lazy(() =>
  import('./pages/Memberships').then((m) => ({ default: m.Memberships }))
);
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Admin = lazy(() => import('./pages/Admin').then((m) => ({ default: m.Admin })));

function PageLoader() {
  return (
    <div
      className="min-h-[55vh] flex items-center justify-center bg-[#EDE6D8]"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="w-8 h-8 rounded-full border-2 border-[#B3965E]/40 border-t-[#6E0D0D] animate-spin" />
    </div>
  );
}

function ScrollToTopOnRouteChange() {
  const { pathname, search, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    const params = new URLSearchParams(search);
    if (params.has('product')) return;

    // Ignore in-page filter updates that replace search params on the same route
    if (!pathnameChanged && navigationType === 'REPLACE' && !hash) return;

    if (hash) {
      const targetId = hash.slice(1);
      const scrollToAnchor = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      const rafId = window.requestAnimationFrame(scrollToAnchor);
      const timerId = window.setTimeout(scrollToAnchor, 120);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
      };
    }

    const resetScrollTopInstant = () => {
      const root = document.documentElement;
      const prevBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      root.scrollTop = 0;
      document.body.scrollTop = 0;
      window.requestAnimationFrame(() => {
        root.style.scrollBehavior = prevBehavior;
      });
    };

    resetScrollTopInstant();
    const rafId = window.requestAnimationFrame(resetScrollTopInstant);
    const timerId = window.setTimeout(resetScrollTopInstant, 80);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [pathname, hash, key, navigationType, search]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.toLowerCase();
  const isAdminRoute = normalizedPath === '/admin' || normalizedPath.startsWith('/admin/');

  if (isAdminRoute) {
    return (
      <div className="min-h-screen flex flex-col overflow-x-clip bg-[#EDE6D8] text-[#0F0D0C]">
        <ScrollToTopOnRouteChange />
        <main className="flex-1">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/*" element={<Admin />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#EDE6D8] text-[#0F0D0C]">
      <ScrollToTopOnRouteChange />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/introduction" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/*" element={<Products />} />
            <Route path="/product" element={<Products />} />
            <Route path="/factory-details" element={<Manufacturing />} />
            <Route path="/factory" element={<Manufacturing />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/extra-services" element={<Memberships />} />
            <Route path="/services" element={<Memberships />} />
            <Route path="/membership" element={<Memberships />} />
            <Route path="/memberships" element={<Memberships />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CatalogProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </CatalogProvider>
    </MotionConfig>
  );
}
