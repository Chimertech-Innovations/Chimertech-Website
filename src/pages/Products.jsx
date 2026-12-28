import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import Reveal, { BackToTop, CountUp, ScrollProgress } from '../components/Reveal';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';

// Products & Product Categories Page — Enterprise B2B Sidebar Catalog Layout
// Inspired by Allflex Livestock Intelligence, Datamars Livestock, Lely & Afimilk.
// Owner: Tarakesh (Products, Product Categories, Product Information, Technology)
// Note: Corporate website only — Enquiry CTAs only (no cart, checkout, or payment).

// Non-white studio photos get matched edge-to-edge fills so no box-in-box seam appears
const FULL_BLEED_STYLES = {
  'pregkine-bovine-pregnancy-rapid-test-kit-pack-of-10': 'bg-[#171918] p-2',
  'rfid-eartags-pack-of-10': 'bg-[#DCE4E8] p-0',
};

function ProductCard({ product, delay = 0, animateOnMount = false }) {
  const specialFrame = FULL_BLEED_STYLES[product.slug];
  const isCover = specialFrame === 'bg-[#DCE4E8] p-0';

  const card = (
    <article className="card-accent-top group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD0C6] hover:shadow-[0_14px_34px_rgba(11,40,30,0.09)]">
      <Link
        to={`/products/${product.slug}`}
        className={`relative flex h-48 w-full items-center justify-center overflow-hidden border-b border-[#EDF0ED] sm:h-52 ${
          specialFrame || 'bg-white p-4'
        }`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className={`transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
            isCover
              ? 'h-full w-full object-cover'
              : specialFrame
                ? 'max-h-full max-w-full rounded-lg object-contain'
                : 'max-h-full max-w-full rounded-xl object-contain'
          }`}
        />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
          {product.group}
        </p>

        <Link to={`/products/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-[#141816] transition-colors group-hover:text-[#14533C]">
            {product.name}
          </h3>
        </Link>

        <p className="mb-3.5 mt-1.5 line-clamp-2 text-[13px] leading-[1.45] text-[#4E5651]">
          {product.summary}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#EDF0ED] pt-3 text-[12.5px]">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#14533C] transition-colors hover:text-[#0B281E]"
          >
            View details
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
            className="font-medium text-[#5A625D] transition-colors hover:text-[#141816]"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );

  if (animateOnMount) {
    return (
      <div className="search-spawn h-full" style={{ '--reveal-delay': `${delay}ms` }}>
        {card}
      </div>
    );
  }

  return (
    <Reveal delay={delay} className="h-full">
      {card}
    </Reveal>
  );
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const validInitialCategory = PRODUCT_CATEGORIES.some((c) => c.id === initialCategory)
    ? initialCategory
    : 'all';

  const [activeCategory, setActiveCategory] = useState(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollSpyCategory, setScrollSpyCategory] = useState('mastitis-udder-care');

  const categoryCounts = useMemo(() => {
    const counts = { all: PRODUCTS.length };
    PRODUCT_CATEGORIES.forEach((cat) => {
      if (cat.id !== 'all') {
        counts[cat.id] = PRODUCTS.filter((p) => p.category === cat.id).length;
      }
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.group.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const groupedSections = useMemo(() => {
    const categoryOrder = PRODUCT_CATEGORIES.filter((c) => c.id !== 'all');
    const sections = [];
    for (const cat of categoryOrder) {
      const catItems = filteredProducts.filter((p) => p.category === cat.id);
      if (catItems.length === 0) continue;

      const subGroups = [];
      const seenGroups = new Set();
      for (const item of catItems) {
        if (!seenGroups.has(item.group)) {
          seenGroups.add(item.group);
          subGroups.push({
            name: item.group,
            items: catItems.filter((p) => p.group === item.group),
          });
        }
      }
      sections.push({ category: cat, count: catItems.length, subGroups });
    }
    return sections;
  }, [filteredProducts]);

  const flagship = useMemo(
    () => PRODUCTS.find((p) => p.slug === 'quadmastest') || PRODUCTS[0],
    []
  );

  const hasActiveFilters = activeCategory !== 'all' || searchQuery.trim() !== '';
  const activeCatObj = PRODUCT_CATEGORIES.find((c) => c.id === activeCategory);
  const currentSpyObj = PRODUCT_CATEGORIES.find((c) => c.id === scrollSpyCategory);

  // Scroll-spy: highlights whichever category section the user is browsing while viewing "All"
  useEffect(() => {
    if (activeCategory !== 'all' || groupedSections.length === 0) return;
    const ids = groupedSections.map((s) => s.category.id);

    const handleScroll = () => {
      const marker = 180; // viewport Y threshold below sticky navbar
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(`cat-${id}`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = id;
        }
      }
      setScrollSpyCategory(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory, groupedSections]);

  function selectCategory(id) {
    setActiveCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: id }, { replace: true });
    }
    document.getElementById('catalog-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetFilters() {
    setActiveCategory('all');
    setSearchQuery('');
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  }

  return (
    <div className="overflow-x-clip bg-[#F6F7F4] font-[var(--font-corp)] text-[#141816]">
      <ScrollProgress />
      <BackToTop />
      {/* 1. DEDICATED FULL-FRAME DEEP FOREST-GREEN HERO (Matches Technology page rhythm) */}
      <section className="relative flex items-center overflow-hidden bg-[#0B281E] py-12 text-white lg:min-h-[min(calc(100vh-80px),700px)] lg:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p
                className="reveal-load text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#9ED4BC]"
                style={{ '--reveal-delay': '120ms' }}
              >
                Chimertech Product Catalog
              </p>
              <h1
                className="reveal-load mt-3 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-[-0.015em] text-white [text-wrap:balance] sm:text-5xl lg:text-[3.1rem]"
                style={{ fontFamily: 'var(--font-editorial)', '--reveal-delay': '340ms' }}
              >
                Dairy health diagnostics and farm equipment.
              </h1>
              <p
                className="reveal-load mt-4 max-w-xl text-[16.5px] leading-[1.68] text-[#D2DDD7]"
                style={{ '--reveal-delay': '560ms' }}
              >
                Browse mastitis detection devices, udder care solutions, rapid test kits, livestock
                nutrition, milking systems, and veterinary tools built for dairy farms and clinics.
              </p>
              <div
                className="reveal-load mt-7 flex flex-wrap items-center gap-4"
                style={{ '--reveal-delay': '780ms' }}
              >
                <a
                  href="#catalog-top"
                  className="btn-sheen-dark group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0B281E] transition hover:bg-[#EAF1EC] active:scale-[0.97]"
                >
                  Browse catalog
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <Link
                  to="/contact?type=product"
                  className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Request datasheet
                </Link>
              </div>
            </div>

            {/* Spacious Architectural Summary Card */}
            <div className="reveal-load lg:col-span-5" style={{ '--reveal-delay': '480ms' }}>
              <div className="grid grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04]">
                <div className="p-7 transition-colors hover:bg-white/[0.04] sm:p-8">
                  <p
                    className="text-3xl font-semibold text-white sm:text-4xl"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    <CountUp end={PRODUCTS.length} duration={1050} />
                  </p>
                  <p className="mt-1.5 text-[13.5px] text-[#B9CAC1]">Official Products</p>
                </div>
                <div className="p-7 transition-colors hover:bg-white/[0.04] sm:p-8">
                  <p
                    className="text-3xl font-semibold text-white sm:text-4xl"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    <CountUp end={PRODUCT_CATEGORIES.length - 1} duration={850} />
                  </p>
                  <p className="mt-1.5 text-[13.5px] text-[#B9CAC1]">Categories</p>
                </div>
                <div className="p-7 transition-colors hover:bg-white/[0.04] sm:p-8">
                  <p
                    className="text-3xl font-semibold text-[#9ED4BC] sm:text-4xl"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    Zero
                  </p>
                  <p className="mt-1.5 text-[13.5px] text-[#B9CAC1]">Reagents on Quadmastest</p>
                </div>
                <div className="p-7 transition-colors hover:bg-white/[0.04] sm:p-8">
                  <p
                    className="text-3xl font-semibold text-[#9ED4BC] sm:text-4xl"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    <CountUp end={10} duration={900} suffix=" sec" />
                  </p>
                  <p className="mt-1.5 text-[13.5px] text-[#B9CAC1]">Mastitis readout</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIDEBAR B2B CATALOG BROWSER (Airy equal spacing + Live Scroll-Spy) */}
      <section id="catalog-top" className="scroll-mt-[80px] py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
            {/* LEFT STICKY CATEGORY & SEARCH SIDEBAR */}
            <aside className="min-w-0">
              <div className="min-w-0 space-y-6 rounded-2xl border border-[#E3E7E3] bg-white p-5 lg:sticky lg:top-[100px]">
                {/* Search */}
                <div>
                  <label
                    htmlFor="catalog-search"
                    className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4A524D]"
                  >
                    Search Catalog
                  </label>
                  <div className="relative mt-2">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B746E]" />
                    <input
                      id="catalog-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Name, kit, tool…"
                      className="w-full rounded-lg border border-[#DCE1DC] bg-[#F8F9F8] py-2.5 pl-9 pr-8 text-[14px] text-[#141816] placeholder:text-[#6B746E] transition focus:border-[#14533C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14533C]/10"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B746E] hover:text-[#141816]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Vertical Category List */}
                <div className="min-w-0 border-t border-[#ECEFEC] pt-5">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4A524D]">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Categories
                    </span>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="text-[12px] font-semibold text-[#14533C] hover:underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  <nav
                    className="flex w-full max-w-full gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
                    role="tablist"
                    aria-label="Product categories"
                  >
                    {PRODUCT_CATEGORIES.map((category) => {
                      const isSelected = activeCategory === category.id;
                      const isInView =
                        activeCategory === 'all' &&
                        !searchQuery.trim() &&
                        category.id !== 'all' &&
                        scrollSpyCategory === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => selectCategory(category.id)}
                          className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left text-[13.5px] transition-colors ${
                            isSelected
                              ? 'bg-[#0B281E] font-semibold text-white'
                              : isInView
                                ? 'bg-[#E9F2ED] font-semibold text-[#0B281E] ring-1 ring-inset ring-[#BFD3C7]'
                                : 'font-medium text-[#222824] hover:bg-[#F1F4F1] hover:text-[#0B281E]'
                          }`}
                        >
                          <span className="flex items-center gap-2 whitespace-nowrap lg:whitespace-normal">
                            {isInView && (
                              <span
                                className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533C] text-[#14533C]"
                                aria-hidden="true"
                              />
                            )}
                            {category.shortLabel}
                          </span>
                          <span
                            className={`text-[11.5px] font-semibold tabular-nums ${
                              isSelected
                                ? 'text-[#9ED4BC]'
                                : isInView
                                  ? 'text-[#14533C]'
                                  : 'text-[#66706A]'
                            }`}
                          >
                            {categoryCounts[category.id]}
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Sidebar Enquiry Note */}
                <div className="hidden border-t border-[#ECEFEC] pt-5 lg:block">
                  <p className="text-[13px] font-semibold text-[#141816]">Bulk or cooperative order?</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#525A55]">
                    Request product datasheets or arrange an on-farm demonstration.
                  </p>
                  <Link
                    to="/contact?type=product"
                    className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#14533C] hover:underline"
                  >
                    Contact sales
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CATALOG CANVAS */}
            <main className="min-w-0">
              {/* Featured Flagship Banner (shown when viewing All) */}
              {!hasActiveFilters && flagship && (
                <Reveal className="mb-12">
                  <div className="overflow-hidden rounded-3xl border border-[#DFE4DF] bg-white">
                    <div className="grid items-center md:grid-cols-12">
                      <div className="flex h-56 items-center justify-center border-b border-[#ECEFEC] bg-white p-6 md:col-span-4 md:h-64 md:border-b-0 md:border-r">
                        <img
                          src="/images/technology/quadmastest-cutout.webp"
                          alt={flagship.imageAlt}
                          className="max-h-full w-auto object-contain transition-transform duration-500 hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-7 sm:p-9 md:col-span-8">
                        <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                          Featured Innovation
                        </p>
                        <h2
                          className="mt-1.5 text-2xl font-semibold text-[#141816] sm:text-3xl"
                          style={{ fontFamily: 'var(--font-editorial)' }}
                        >
                          {flagship.name}
                        </h2>
                        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[#3F4642]">
                          {flagship.summary}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <Link
                            to={`/products/${flagship.slug}`}
                            className="btn-sheen group inline-flex items-center gap-2 rounded-lg bg-[#0B281E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#14533C] active:scale-[0.97]"
                          >
                            View specifications
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </Link>
                          <Link
                            to={`/contact?type=demo&product=${encodeURIComponent(flagship.name)}`}
                            className="inline-flex items-center rounded-lg border border-[#CDD4CF] bg-white px-5 py-2.5 text-sm font-medium text-[#141816] transition hover:border-[#636A66]"
                          >
                            Request demo
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )}

              {/* Active Results Summary Header (Sticky bar when scrolling All so active category stays visible) */}
              <div className="sticky top-[80px] z-20 mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE1DC] bg-[#F6F7F4]/95 py-3.5 backdrop-blur-sm">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h2
                    className="text-lg font-semibold text-[#141816] sm:text-xl"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    {searchQuery.trim()
                      ? `Search results for “${searchQuery.trim()}”`
                      : activeCategory === 'all'
                        ? currentSpyObj?.label || 'All Products'
                        : activeCatObj?.label || 'All Products'}
                  </h2>
                  <p className="text-[12.5px] text-[#525A55]">
                    {searchQuery.trim() ? (
                      <>
                        <strong className="font-semibold text-[#141816]">
                          {filteredProducts.length}
                        </strong>{' '}
                        of {PRODUCTS.length} products
                      </>
                    ) : activeCategory === 'all' ? (
                      <>
                        Showing{' '}
                        <strong className="font-semibold text-[#141816]">
                          {categoryCounts[scrollSpyCategory] || 0}
                        </strong>{' '}
                        in this category · {PRODUCTS.length} total
                      </>
                    ) : (
                      <>
                        <strong className="font-semibold text-[#141816]">
                          {filteredProducts.length}
                        </strong>{' '}
                        of {PRODUCTS.length} products
                      </>
                    )}
                  </p>
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-[12.5px] font-semibold text-[#14533C] hover:underline"
                  >
                    Show all products
                  </button>
                )}
              </div>

              {/* Grouped Product Grids (3 spacious columns on desktop) */}
              {groupedSections.length === 0 ? (
                <div className="rounded-2xl border border-[#E3E7E3] bg-white px-6 py-20 text-center">
                  <p
                    className="text-xl font-semibold text-[#141816]"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    No matching products found
                  </p>
                  <p className="mt-2 text-sm text-[#525A55]">
                    Try another keyword or clear your selected category.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-6 rounded-lg bg-[#0B281E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#14533C]"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="space-y-16">
                  {groupedSections.map((section) => (
                    <div
                      key={section.category.id}
                      id={`cat-${section.category.id}`}
                      className="scroll-mt-40 space-y-10"
                    >
                      {activeCategory === 'all' && (
                        <Reveal>
                          <div className="flex flex-wrap items-baseline justify-between gap-2 border-l-4 border-[#14533C] pl-4">
                            <div>
                              <h3
                                className="text-xl font-semibold text-[#141816] sm:text-2xl"
                                style={{ fontFamily: 'var(--font-editorial)' }}
                              >
                                {section.category.label}
                              </h3>
                              <p className="mt-1 text-[14px] text-[#4E5651]">
                                {section.category.description}
                              </p>
                            </div>
                            <span className="text-[13px] font-semibold text-[#4A524D]">
                              {section.count} items
                            </span>
                          </div>
                        </Reveal>
                      )}

                      {section.subGroups.map((sub) => (
                        <div key={`${activeCategory}-${searchQuery}-${sub.name}`}>
                          <div className="mb-5 flex items-center justify-between">
                            <h4 className="text-[13px] font-bold uppercase tracking-[0.07em] text-[#2A312D]">
                              {sub.name}
                            </h4>
                            <span className="text-[12px] font-medium text-[#66706A]">
                              {sub.items.length}
                            </span>
                          </div>

                          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {sub.items.map((product, idx) => (
                              <ProductCard
                                key={`${activeCategory}|${searchQuery}|${product.slug}`}
                                product={product}
                                animateOnMount={hasActiveFilters}
                                delay={hasActiveFilters ? Math.min(idx * 105, 840) : (idx % 3) * 140}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* 3. CORPORATE ENQUIRY BAND */}
      <section className="border-t border-[#E3E7E3] bg-white py-14 lg:py-16">
        <div className="mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2
              className="text-2xl font-semibold text-[#141816] [text-wrap:balance]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Need product datasheets or bulk institutional supply?
            </h2>
            <p className="mt-1.5 text-[15px] text-[#4E5651]">
              Connect with our sales team for documentation, demos, or cooperative enquiries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact?type=product"
              className="btn-sheen group inline-flex items-center gap-2 rounded-lg bg-[#0B281E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#14533C] active:scale-[0.97]"
            >
              Contact Sales
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact?type=demo"
              className="inline-flex items-center rounded-lg border border-[#C9CEC9] bg-white px-6 py-3 text-sm font-medium text-[#141816] transition hover:border-[#636A66]"
            >
              Schedule a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
