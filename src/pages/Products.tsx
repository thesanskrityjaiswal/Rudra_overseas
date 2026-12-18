import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FabricSwatchCard } from '../components/FabricSwatchCard';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { FABRIC_MATERIALS, FabricMaterial, IMAGES } from '../data/company';
import { ProductCategory, ProductItem } from '../data/products';
import { useCatalog } from '../context/CatalogContext';

type SortOption = 'featured' | 'catalog' | 'name-asc' | 'name-desc';

function resolveFabricName(paramValue: string | null): 'All' | string {
  if (!paramValue) return 'All';
  const normalized = paramValue.trim().toLowerCase();
  const matched = FABRIC_MATERIALS.find(
    (f) => f.id.toLowerCase() === normalized || f.name.toLowerCase() === normalized
  );
  return matched ? matched.name : 'All';
}

export const Products: React.FC = () => {
  const { categories, products } = useCatalog();
  const categoryOptions = useMemo<Array<'All' | ProductCategory>>(
    () => ['All', ...categories],
    [categories]
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category') as 'All' | ProductCategory | null;
  const paramFabric = searchParams.get('fabric');
  const paramProductId = searchParams.get('product');

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>(
    paramCategory && categoryOptions.includes(paramCategory) ? paramCategory : 'All'
  );
  const [selectedFabric, setSelectedFabric] = useState<'All' | string>(
    resolveFabricName(paramFabric)
  );
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('catalog');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [fabricGuideExpanded, setFabricGuideExpanded] = useState(false);

  useEffect(() => {
    const nextCat = searchParams.get('category') as 'All' | ProductCategory | null;
    setSelectedCategory(nextCat && categoryOptions.includes(nextCat) ? nextCat : 'All');
    setSelectedFabric(resolveFabricName(searchParams.get('fabric')));
  }, [searchParams, categoryOptions]);

  useEffect(() => {
    if (!paramProductId) return;
    const targetEl = document.getElementById(`product-${paramProductId}`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [paramProductId, selectedCategory, selectedFabric]);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileFiltersOpen]);

  const updateParams = (nextCategory: 'All' | ProductCategory, nextFabric: 'All' | string) => {
    const nextParams = new URLSearchParams();
    if (nextCategory !== 'All') {
      nextParams.set('category', nextCategory);
    }
    if (nextFabric !== 'All') {
      const fabricObj = FABRIC_MATERIALS.find((f) => f.name === nextFabric);
      nextParams.set('fabric', fabricObj ? fabricObj.id : nextFabric);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleCategoryChange = (category: 'All' | ProductCategory) => {
    setSelectedCategory(category);
    updateParams(category, selectedFabric);
  };

  const handleFabricChange = (fabricName: 'All' | string) => {
    const resolved =
      selectedFabric === fabricName && fabricName !== 'All' ? 'All' : fabricName;
    setSelectedFabric(resolved);
    updateParams(selectedCategory, resolved);
  };

  const resetAllFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedFabric('All');
    setSortBy('catalog');
    setSearchParams({}, { replace: true });
  };

  const activeFabricData: FabricMaterial | null = useMemo(() => {
    if (selectedFabric === 'All') return null;
    return FABRIC_MATERIALS.find((f) => f.name === selectedFabric) ?? null;
  }, [selectedFabric]);

  const categoryCards = useMemo(() => {
    return categories.map((category) => {
      const items = products.filter((p) => p.category === category);
      const lead = items[0];
      return {
        category,
        count: items.length,
        image: lead?.image ?? IMAGES.scarvesApparel,
        fallbackImage: lead?.fallbackImage ?? IMAGES.scarvesApparel,
      };
    });
  }, [categories, products]);

  const fabricCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const fabric of FABRIC_MATERIALS) {
      const count = products.filter(
        (p) =>
          p.primaryFabric === fabric.name || p.availableFabrics.includes(fabric.name)
      ).length;
      map.set(fabric.name, count);
    }
    return map;
  }, [products]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    map.set('All', products.length);
    for (const cat of categories) {
      map.set(cat, products.filter((p) => p.category === cat).length);
    }
    return map;
  }, [categories, products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesFabric =
        selectedFabric === 'All' ||
        product.primaryFabric === selectedFabric ||
        product.availableFabrics.includes(selectedFabric);
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.fabricNote.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.primaryFabric.toLowerCase().includes(normalizedQuery) ||
        product.availableFabrics.some((f) => f.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesFabric && matchesQuery;
    });

    if (sortBy === 'featured') {
      return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [products, selectedCategory, selectedFabric, query, sortBy]);

  const shouldShowGroupedSections =
    selectedCategory === 'All' &&
    selectedFabric === 'All' &&
    query.trim().length === 0 &&
    sortBy === 'catalog';

  const groupedSections = useMemo(() => {
    if (!shouldShowGroupedSections) return [];
    return categories.map((category, index) => ({
      index: index + 1,
      category,
      items: filteredProducts.filter((item) => item.category === category),
    })).filter((section) => section.items.length > 0);
  }, [categories, filteredProducts, shouldShowGroupedSections]);

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedFabric !== 'All' ? 1 : 0) +
    (query.trim().length > 0 ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0 || sortBy !== 'catalog';

  return (
    <div className="bg-[#EDE6D8] min-h-screen">
      {/* 1. Compact Storefront Collection Header */}
      <section className="bg-[#FAF5EC] border-b border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs font-bold text-[#6E0D0D]"
              >
                <Link to="/" className="hover:underline">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#0F0D0C]">
                  {selectedCategory === 'All' ? 'All Collections' : selectedCategory}
                </span>
              </nav>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0F0D0C] leading-tight">
                {selectedCategory === 'All'
                  ? 'Export Collections & Botanical Fabrics'
                  : selectedCategory}
              </h1>

              <p className="text-xs sm:text-sm font-semibold text-[#29231E] max-w-2xl">
                {categories.length} crafted export lines in 13 pure organic and botanical fabrics · 100% AZO &amp; PCP free · Custom sampling available.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs font-bold uppercase tracking-wider border border-[#6E0D0D] text-[#6E0D0D] hover:bg-[#6E0D0D] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Request Swatches</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </Link>
            </div>
          </div>

          {/* 2. Shop by Category Horizontal Visual Strip */}
          <div className="mt-6 pt-5 border-t border-[#C8B89E]/70">
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                Shop by Category
              </p>
              <span className="text-[11px] font-bold text-[#29231E] tabular-nums">
                {categories.length} Collections
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Shop by Category"
              className="flex items-stretch gap-2.5 sm:gap-3 overflow-x-auto pb-2 snap-x snap-mandatory touch-scroll-x touch-pan-x"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => handleCategoryChange('All')}
                className={`snap-start w-26 sm:w-32 shrink-0 flex flex-col justify-between p-2 border text-left transition-all cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#6E0D0D] text-white border-[#6E0D0D] shadow-sm'
                    : 'bg-[#EDE6D8] text-[#0F0D0C] border-[#C8B89E] hover:border-[#6E0D0D]/60'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#1C1917]/10 mb-2">
                  <ResilientImage
                    src={IMAGES.scarvesApparel}
                    alt="All Rudra Overseas Collections"
                    loading="eager"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight truncate">All Styles</p>
                  <p
                    className={`text-[10px] font-semibold tabular-nums mt-0.5 ${
                      selectedCategory === 'All' ? 'text-[#FFE8B8]' : 'text-[#6E0D0D]'
                    }`}
                  >
                    {products.length} Items
                  </p>
                </div>
              </button>

              {categoryCards.map((item, idx) => {
                const active = selectedCategory === item.category;
                return (
                  <button
                    key={item.category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(item.category)}
                    className={`snap-start w-28 sm:w-34 shrink-0 flex flex-col justify-between p-2 border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#6E0D0D] text-white border-[#6E0D0D] shadow-sm'
                        : 'bg-[#EDE6D8] text-[#0F0D0C] border-[#C8B89E] hover:border-[#6E0D0D]/60'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF5EC] mb-2">
                      <ResilientImage
                        src={item.image}
                        fallbackSrc={item.fallbackImage}
                        alt={item.category}
                        loading={idx < 4 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-tight truncate">
                        {item.category}
                      </p>
                      <p
                        className={`text-[10px] font-semibold tabular-nums mt-0.5 ${
                          active ? 'text-[#FFE8B8]' : 'text-[#6E0D0D]'
                        }`}
                      >
                        {item.count} Styles
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Highlighted Botanical Fabrics Ribbon (Compact + Expandable Weave Guide) */}
      <section
        id="fabrics-library"
        className="scroll-mt-20 bg-[#E3D7C3] border-b border-[#B3965E]/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#6E0D0D] shrink-0" />
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                Highlighted Botanical Fabrics · Tap to Filter ({FABRIC_MATERIALS.length})
              </p>
            </div>

            <div className="flex items-center gap-3">
              {selectedFabric !== 'All' && (
                <button
                  type="button"
                  onClick={() => handleFabricChange('All')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6E0D0D] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Fabric</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setFabricGuideExpanded((prev) => !prev)}
                aria-expanded={fabricGuideExpanded}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F0D0C] hover:text-[#6E0D0D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{fabricGuideExpanded ? 'Compact Bar' : 'Inspect All 13 Fabrics'}</span>
                {fabricGuideExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {fabricGuideExpanded ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pt-1 pb-2">
              {FABRIC_MATERIALS.map((fabric) => (
                <FabricSwatchCard
                  key={fabric.id}
                  fabric={fabric}
                  active={selectedFabric === fabric.name}
                  count={fabricCounts.get(fabric.name) ?? 0}
                  onClick={() => handleFabricChange(fabric.name)}
                />
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 touch-scroll-x touch-pan-x">
              {FABRIC_MATERIALS.map((fabric) => {
                const active = selectedFabric === fabric.name;
                return (
                  <button
                    key={fabric.id}
                    type="button"
                    onClick={() => handleFabricChange(fabric.name)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2.5 px-3 py-2 min-h-[42px] border text-left transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#6E0D0D] text-white border-[#6E0D0D]'
                        : 'bg-[#FAF5EC] text-[#0F0D0C] border-[#C8B89E] hover:border-[#6E0D0D]/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 border ${
                        active ? 'border-[#FFE8B8]' : 'border-black/20'
                      }`}
                      style={{ backgroundColor: fabric.swatchColor }}
                    />
                    <span className="text-xs font-bold">{fabric.name}</span>
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        active ? 'text-[#FFE8B8]' : 'text-[#6E0D0D]'
                      }`}
                    >
                      {fabricCounts.get(fabric.name) ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Storefront Workspace: Sticky Left Filter Rail (Desktop) + Responsive Product Grid */}
      <section className="py-6 sm:py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Desktop Left Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-[88px] lg:max-h-[calc(100vh-104px)] lg:overflow-y-auto overscroll-contain sidebar-scroll bg-[#FAF5EC] border border-[#C8B89E] divide-y divide-[#C8B89E]/75">
              {/* Search */}
              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                    Search
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="text-xs font-bold text-[#6E0D0D] hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#0F0D0C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={2}
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Fabric, scarf, garment..."
                    aria-label="Search catalogue"
                    className="w-full pl-9 pr-8 py-2 text-sm font-semibold bg-[#EDE6D8]/60 border border-[#C8B89E] text-[#0F0D0C] placeholder:text-[#3D352E] focus:outline-none focus:border-[#6E0D0D]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#0F0D0C] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categories */}
              <div className="p-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                  Categories
                </p>
                <ul className="space-y-0.5">
                  {categoryOptions.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <li key={category}>
                        <button
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer text-left ${
                            active
                              ? 'bg-[#6E0D0D] text-white'
                              : 'text-[#0F0D0C] hover:bg-[#EDE6D8]'
                          }`}
                        >
                          <span className="truncate">
                            {category === 'All' ? 'All Collections' : category}
                          </span>
                          <span className="tabular-nums shrink-0">
                            {categoryCounts.get(category) ?? 0}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Botanical Fabrics */}
              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                    Botanical Fabrics
                  </p>
                  <span className="text-[11px] font-bold text-[#0F0D0C] tabular-nums">
                    13
                  </span>
                </div>
                <ul className="space-y-0.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleFabricChange('All')}
                      className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                        selectedFabric === 'All'
                          ? 'bg-[#6E0D0D] text-white'
                          : 'text-[#0F0D0C] hover:bg-[#EDE6D8]'
                      }`}
                    >
                      <span>All Fabrics</span>
                      <span className="tabular-nums">{products.length}</span>
                    </button>
                  </li>
                  {FABRIC_MATERIALS.map((fabric) => {
                    const active = selectedFabric === fabric.name;
                    return (
                      <li key={fabric.id}>
                        <button
                          type="button"
                          onClick={() => handleFabricChange(fabric.name)}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#6E0D0D] text-white'
                              : 'text-[#0F0D0C] hover:bg-[#EDE6D8]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              aria-hidden="true"
                              className="w-3.5 h-3.5 shrink-0 border border-black/25"
                              style={{ backgroundColor: fabric.swatchColor }}
                            />
                            <span className="truncate">{fabric.name}</span>
                          </span>
                          <span className="tabular-nums shrink-0">
                            {fabricCounts.get(fabric.name) ?? 0}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Production Compliance Note */}
              <div className="p-4 bg-[#211C19] text-white space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFE8B8]">
                  Bespoke Export Orders
                </p>
                <p className="text-xs font-semibold leading-relaxed text-[#FAF5EC]">
                  Digital Printing · Screen Printing · Tie &amp; Dye · Block Printing · Hand Weaving
                </p>
                <p className="text-[11px] font-bold text-[#FFE8B8]">
                  100% AZO &amp; PCP Free
                </p>
              </div>
            </aside>

            {/* Right Main Shopping Column */}
            <div className="lg:col-span-9 space-y-6">
              {/* Active Fabric Dossier Banner */}
              {activeFabricData && (
                <motion.div
                  key={activeFabricData.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#FAF5EC] border border-[#6E0D0D] p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(28,25,23,0.16)]"
                >
                  <div className="flex flex-col md:flex-row gap-5 md:items-center justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        aria-hidden="true"
                        className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 border border-[#B3965E] overflow-hidden"
                        style={{ backgroundColor: activeFabricData.swatchColor }}
                      >
                        <svg className="w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern
                              id={`dossier-${activeFabricData.id}`}
                              width="10"
                              height="10"
                              patternUnits="userSpaceOnUse"
                            >
                              <path
                                d="M 0 3 L 10 3 M 0 8 L 10 8 M 3 0 L 3 10 M 8 0 L 8 10"
                                stroke="#FAF5EC"
                                strokeWidth="0.9"
                                fill="none"
                              />
                            </pattern>
                          </defs>
                          <rect
                            width="100%"
                            height="100%"
                            fill={`url(#dossier-${activeFabricData.id})`}
                          />
                        </svg>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                          <Layers className="w-3.5 h-3.5" />
                          <span>{activeFabricData.originType}</span>
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F0D0C]">
                          {activeFabricData.name}
                        </h2>
                        <p className="text-xs sm:text-sm font-semibold text-[#11100F] max-w-2xl leading-relaxed">
                          {activeFabricData.character}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap md:flex-col items-stretch gap-2 shrink-0">
                      <WhatsAppButton
                        productName={`${activeFabricData.name} (${activeFabricData.originType}) Fabric Swatches`}
                        label={`Enquire ${activeFabricData.name}`}
                        className="min-h-[42px] justify-center whitespace-nowrap"
                      />
                      <button
                        type="button"
                        onClick={() => handleFabricChange('All')}
                        className="px-4 py-2 min-h-[40px] text-xs font-bold uppercase tracking-wider border border-[#0F0D0C]/40 text-[#0F0D0C] hover:border-[#6E0D0D] hover:text-[#6E0D0D] transition-colors cursor-pointer"
                      >
                        Clear Fabric
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#C8B89E]/75 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#6E0D0D] text-[10px]">
                        Weave &amp; Structure
                      </p>
                      <p className="mt-0.5 font-semibold text-[#0F0D0C]">
                        {activeFabricData.weaveStyle}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#6E0D0D] text-[10px]">
                        Ideal Products
                      </p>
                      <p className="mt-0.5 font-semibold text-[#0F0D0C]">
                        {activeFabricData.idealFor}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#6E0D0D] text-[10px]">
                        Compliance
                      </p>
                      <p className="mt-0.5 font-semibold text-[#0F0D0C] flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#6E0D0D] shrink-0" />
                        <span>{activeFabricData.finishNote}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Unified Storefront Toolbar (Search on mobile, Filter Drawer Trigger, Sort & Active Summary) */}
              <div className="bg-[#FAF5EC] border border-[#C8B89E] p-3 sm:px-5 sm:py-3.5 space-y-3">
                {/* Mobile Search Input */}
                <div className="lg:hidden relative">
                  <Search
                    className="w-4 h-4 text-[#0F0D0C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={2}
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search styles, jute bags, silk, bandanas..."
                    aria-label="Search fabrics or products"
                    className="w-full pl-9 pr-9 py-2.5 min-h-[44px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] placeholder:text-[#3D352E] focus:outline-none focus:border-[#6E0D0D]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#0F0D0C]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Toolbar Controls Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-xs sm:text-sm font-bold text-[#0F0D0C]">
                      <span className="text-[#6E0D0D] tabular-nums">
                        {filteredProducts.length}
                      </span>{' '}
                      {filteredProducts.length === 1 ? 'Style' : 'Styles'}
                      {selectedCategory !== 'All' && (
                        <span> · {selectedCategory}</span>
                      )}
                      {selectedFabric !== 'All' && (
                        <span> · {selectedFabric}</span>
                      )}
                    </p>

                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="text-xs font-bold text-[#6E0D0D] underline underline-offset-2 cursor-pointer"
                      >
                        Reset All
                      </button>
                    )}
                  </div>

                  {/* Mobile 50/50 Filters + Sort | Desktop Sort */}
                  <div className="grid grid-cols-2 lg:flex items-center gap-2.5 w-full lg:w-auto">
                    <button
                      type="button"
                      onClick={() => setMobileFiltersOpen(true)}
                      className="lg:hidden inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] text-xs font-bold uppercase tracking-wider bg-[#1C1917] text-white cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4 shrink-0" />
                      <span>
                        Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                      </span>
                    </button>

                    <div className="flex items-center gap-2 min-w-0">
                      <label
                        htmlFor="product-sort"
                        className="hidden sm:inline text-xs font-bold uppercase tracking-wider text-[#29231E] whitespace-nowrap"
                      >
                        Sort:
                      </label>
                      <select
                        id="product-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="w-full lg:w-auto px-3 py-2.5 min-h-[44px] lg:min-h-[38px] text-xs font-bold bg-[#EDE6D8]/70 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D] cursor-pointer"
                      >
                        <option value="catalog">Collection Order</option>
                        <option value="featured">Featured First</option>
                        <option value="name-asc">Name: A to Z</option>
                        <option value="name-desc">Name: Z to A</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Grid / Grouped Category Showcase */}
              {filteredProducts.length === 0 ? (
                <div className="bg-[#FAF5EC] border border-[#C8B89E] p-8 sm:p-12 text-center space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F0D0C]">
                    No matching styles found
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-[#11100F] max-w-md mx-auto">
                    All {categories.length} export product categories can also be custom-manufactured in any of our 13 botanical fabrics upon request.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="px-5 py-2.5 min-h-[44px] text-xs font-bold uppercase tracking-wider border border-[#0F0D0C]/45 text-[#0F0D0C] hover:border-[#6E0D0D] cursor-pointer"
                    >
                      Reset Filters
                    </button>
                    <WhatsAppButton
                      productName={
                        selectedFabric !== 'All'
                          ? `Custom ${selectedCategory === 'All' ? 'Textile' : selectedCategory} in ${selectedFabric}`
                          : 'Custom Fabric Manufacturing Enquiry'
                      }
                      label="Request Custom Production"
                      className="min-h-[44px]"
                    />
                  </div>
                </div>
              ) : shouldShowGroupedSections ? (
                <div className="space-y-12 sm:space-y-14">
                  {groupedSections.map((section) => (
                    <div
                      key={section.category}
                      id={section.category.toLowerCase().replace(/\s+/g, '-')}
                      className="space-y-4 sm:space-y-5"
                    >
                      <div className="flex flex-wrap items-end justify-between gap-2 sm:gap-3 pb-2.5 border-b border-[#6E0D0D]/30">
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-serif text-xl sm:text-2xl italic font-bold text-[#6E0D0D] tabular-nums shrink-0">
                            {String(section.index).padStart(2, '0')}
                          </span>
                          <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0F0D0C] leading-tight">
                            {section.category}
                          </h2>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCategoryChange(section.category)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#6E0D0D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span className="tabular-nums">
                            View Only ({section.items.length})
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
                        {section.items.map((product: ProductItem, index: number) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            index={index}
                            initialOpen={paramProductId === product.id}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      initialOpen={paramProductId === product.id}
                      disableScrollReveal
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Slide-Over Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Filter collections and fabrics"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 z-50 lg:hidden bg-[#1C1917]/75 backdrop-blur-xs flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm h-full bg-[#FAF5EC] flex flex-col border-l border-[#C8B89E] shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="px-4 py-3.5 border-b border-[#C8B89E] flex items-center justify-between bg-[#EDE6D8]">
                <h2 className="font-serif text-xl font-bold text-[#0F0D0C]">
                  Filter Collections
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex items-center justify-center w-10 h-10 text-[#0F0D0C] hover:text-[#6E0D0D] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Filter Lists */}
              <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-6">
                {/* Categories */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                    Product Categories
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {categoryOptions.map((category) => {
                      const active = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          className={`flex items-center justify-between px-3 py-2.5 min-h-[44px] text-xs font-bold border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#6E0D0D] text-white border-[#6E0D0D]'
                              : 'bg-[#EDE6D8]/50 text-[#0F0D0C] border-[#C8B89E]'
                          }`}
                        >
                          <span>{category === 'All' ? 'All Collections' : category}</span>
                          <span className="tabular-nums">
                            {categoryCounts.get(category) ?? 0}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fabrics */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                    Botanical Fabrics
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleFabricChange('All')}
                      className={`px-3 py-2.5 min-h-[44px] text-left text-xs font-bold border transition-colors cursor-pointer ${
                        selectedFabric === 'All'
                          ? 'bg-[#6E0D0D] text-white border-[#6E0D0D]'
                          : 'bg-[#EDE6D8]/50 text-[#0F0D0C] border-[#C8B89E]'
                      }`}
                    >
                      All Fabrics
                    </button>
                    {FABRIC_MATERIALS.map((fabric) => {
                      const active = selectedFabric === fabric.name;
                      return (
                        <button
                          key={fabric.id}
                          type="button"
                          onClick={() => handleFabricChange(fabric.name)}
                          className={`px-3 py-2.5 min-h-[44px] text-left text-xs font-bold border flex items-center gap-2 transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#6E0D0D] text-white border-[#6E0D0D]'
                              : 'bg-[#EDE6D8]/50 text-[#0F0D0C] border-[#C8B89E]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-3.5 h-3.5 shrink-0 border border-black/20"
                            style={{ backgroundColor: fabric.swatchColor }}
                          />
                          <span className="truncate">{fabric.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sticky Drawer Footer */}
              <div className="p-4 border-t border-[#C8B89E] bg-[#EDE6D8] grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-wider border border-[#0F0D0C]/45 text-[#0F0D0C] cursor-pointer"
                >
                  Reset All
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white cursor-pointer"
                >
                  Show {filteredProducts.length} Styles
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
