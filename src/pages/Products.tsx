import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/company';
import { PRODUCT_CATEGORIES, PRODUCTS, ProductCategory } from '../data/products';

const FILTER_OPTIONS: Array<'All' | ProductCategory> = ['All', ...PRODUCT_CATEGORIES];

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category') as 'All' | ProductCategory | null;
  const paramProductId = searchParams.get('product');

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>(
    paramCategory && FILTER_OPTIONS.includes(paramCategory) ? paramCategory : 'All'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const nextParam = searchParams.get('category') as 'All' | ProductCategory | null;
    if (nextParam && FILTER_OPTIONS.includes(nextParam)) {
      setSelectedCategory(nextParam);
    } else if (!nextParam) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  useEffect(() => {
    if (!paramProductId) return;
    const targetEl = document.getElementById(`product-${paramProductId}`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [paramProductId, selectedCategory]);

  const handleCategoryChange = (category: 'All' | ProductCategory) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      searchParams.delete('product');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.fabricNote.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const groupedSections = useMemo(() => {
    const categoriesToShow: ProductCategory[] =
      selectedCategory === 'All' ? PRODUCT_CATEGORIES : [selectedCategory];

    return categoriesToShow
      .map((category, index) => ({
        index:
          selectedCategory === 'All'
            ? index + 1
            : PRODUCT_CATEGORIES.indexOf(category) + 1,
        category,
        items: filteredProducts.filter((item) => item.category === category),
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredProducts, selectedCategory]);

  return (
    <div>
      {/* Editorial Collection Header */}
      <section className="relative overflow-hidden bg-[#1C1917] text-[#F5F3EE] border-b border-[#B3965E]/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#6E0D0D]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/4 w-[420px] h-[420px] rounded-full bg-[#B3965E]/10 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4 sm:space-y-5"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="w-6 sm:w-8 h-[2px] bg-[#FFE8B8] shrink-0" />
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFE8B8]">
                  Export Lookbook · Rudra Overseas
                </p>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-tight text-white leading-[1.08]">
                Curated Textile &amp; Craft Collections
              </h1>

              <p className="text-sm sm:text-lg font-semibold leading-relaxed text-white max-w-2xl">
                Explore our six signature export lines — Scarves, Jute Bags, Beach Mats, Scrunchies, Bandanas, and Beach Wear — crafted in 100% AZO &amp; PCP free organic textiles.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors shadow-md"
                >
                  <span>Contact Export Desk</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
                <span className="text-xs font-semibold tracking-wide text-[#FFE8B8]">
                  Tap the WhatsApp icon on any item to share directly
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="p-2 border border-[#B3965E]/35 bg-[#292524]/80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]">
                <div className="aspect-[16/10] overflow-hidden bg-[#1C1917]">
                  <ResilientImage
                    src={IMAGES.scarvesApparel}
                    alt="Rudra Overseas curated scarves, bandanas, and resort textiles"
                    loading="eager"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clean Category Filter & Search Bar */}
      <section className="bg-[#E3D7C3] border-b border-[#B3965E]/50 lg:sticky lg:top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {FILTER_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2.5 min-h-[40px] text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6E0D0D] ${
                    active
                      ? 'bg-[#6E0D0D] text-white border border-[#6E0D0D]'
                      : 'bg-[#FAF5EC] text-[#0F0D0C] border border-[#C8B89E]/80 hover:bg-[#F3E9D6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#0F0D0C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full pl-10 pr-9 py-2 text-sm font-semibold bg-[#FAF5EC] border border-[#C8B89E] text-[#0F0D0C] placeholder:text-[#3D352E] focus:outline-none focus:border-[#6E0D0D]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#0F0D0C] hover:text-[#6E0D0D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Category-Wise Product Galleries */}
      <section className="py-14 sm:py-18 lg:py-20 bg-[#EDE6D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
          {groupedSections.length === 0 ? (
            <div className="bg-[#FAF5EC] border border-[#C8B89E] p-12 text-center max-w-xl mx-auto space-y-4">
              <h2 className="font-serif text-3xl font-bold text-[#0F0D0C]">
                No matching products found
              </h2>
              <p className="text-sm font-semibold text-[#11100F]">
                Try resetting your search or reach out directly to discuss custom textile specifications.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    handleCategoryChange('All');
                  }}
                  className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider border border-[#0F0D0C]/45 text-[#0F0D0C] hover:border-[#6E0D0D] cursor-pointer"
                >
                  Reset Filters
                </button>
                <Link
                  to="/contact"
                  className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          ) : (
            groupedSections.map((section) => (
              <div
                key={section.category}
                id={section.category.toLowerCase().replace(/\s+/g, '-')}
                className="space-y-7"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#6E0D0D]/30">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-2xl sm:text-3xl italic font-bold text-[#6E0D0D] tabular-nums">
                      0{section.index}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-[#0F0D0C]">
                      {section.category}
                    </h2>
                  </div>

                  <span className="text-xs font-bold tracking-wider uppercase text-[#4F0808] tabular-nums whitespace-nowrap">
                    {section.items.length} {section.items.length === 1 ? 'Style' : 'Styles'}
                  </span>
                </div>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${
                    section.items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                  }`}
                >
                  {section.items.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      initialOpen={paramProductId === product.id}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
