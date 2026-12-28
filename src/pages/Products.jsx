import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import Reveal from '../components/Reveal';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';

// Products & Product Categories Page
// Clean, minimal corporate layout inspired by Allflex, Lely, Datamars, Labby & Afimilk.
// Owner: Tarakesh (Products, Product Categories, Product Information, Technology)
// Note: Corporate website only — Enquiry CTAs only (no cart, checkout, or payment).

function ProductCard({ product, delay = 0, animateOnMount = false }) {
  const inner = (
    <article className="group flex flex-col">
      <Link
        to={`/products/${product.slug}`}
        className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-[#F5F6F4] p-6 transition-colors duration-200 group-hover:bg-[#ECEFED]"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <Link to={`/products/${product.slug}`}>
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#1C1F1D] transition-colors group-hover:text-[#14533C]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-1 text-[13.5px] text-[#5B635E]">
            {product.summary}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between text-[13.5px]">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 font-medium text-[#14533C] transition-colors hover:text-[#0C3828]"
          >
            View details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
            className="font-medium text-[#636A66] transition-colors hover:text-[#1C1F1D]"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );

  if (animateOnMount) {
    return (
      <div className="search-spawn" style={{ '--reveal-delay': `${delay}ms` }}>
        {inner}
      </div>
    );
  }

  return <Reveal delay={delay}>{inner}</Reveal>;
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const validInitialCategory = PRODUCT_CATEGORIES.some((c) => c.id === initialCategory)
    ? initialCategory
    : 'all';

  const [activeCategory, setActiveCategory] = useState(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState('');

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

  // Group filtered products by Category -> Product Group so similar items stay together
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

  const hasActiveFilters = activeCategory !== 'all' || searchQuery.trim() !== '';

  function selectCategory(id) {
    setActiveCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: id }, { replace: true });
    }
  }

  function resetFilters() {
    setActiveCategory('all');
    setSearchQuery('');
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  }

  return (
    <div className="bg-white font-[var(--font-corp)] text-[#1C1F1D]">
      {/* 1. CLEAN EDITORIAL HERO */}
      <section className="border-b border-[#E5E7E4] bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <p
              className="reveal-load text-[13px] font-semibold tracking-wide text-[#0E3F2D]"
              style={{ '--reveal-delay': '80ms' }}
            >
              Chimertech Products
            </p>
            <h1
              className="mt-3 text-4xl font-semibold leading-[1.15] tracking-[-0.015em] text-[#141816] sm:text-[3.1rem]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              <span className="reveal-load block" style={{ '--reveal-delay': '260ms' }}>
                Dairy health diagnostics
              </span>
              <span className="reveal-load block" style={{ '--reveal-delay': '480ms' }}>
                and farm equipment.
              </span>
            </h1>
            <p
              className="reveal-load mt-5 max-w-2xl text-[17px] leading-[1.65] text-[#2E3431]"
              style={{ '--reveal-delay': '720ms' }}
            >
              Browse mastitis detection devices, udder care solutions, rapid test kits, livestock
              nutrition, milking systems, and veterinary tools built for dairy farms and clinics.
            </p>
          </div>
        </div>
      </section>

      {/* 2. MINIMAL UNDERLINE CATEGORY TABS + SEARCH */}
      <section className="sticky top-20 z-30 border-b border-[#E5E7E4] bg-white/95 backdrop-blur-sm">
        <div className="container-page flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <nav
            className="flex items-center gap-3.5 overflow-x-auto lg:gap-4"
            role="tablist"
            aria-label="Product categories"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectCategory(category.id)}
                  className={`shrink-0 border-b-2 py-3.5 text-[13px] whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'border-[#0E3F2D] font-bold text-[#0E3F2D]'
                      : 'border-transparent font-semibold text-[#1C1F1D] hover:text-[#0E3F2D]'
                  }`}
                >
                  {category.shortLabel}
                  <span
                    className={`ml-1 text-[11px] font-medium ${
                      isSelected ? 'text-[#14533C]' : 'text-[#4A524D]'
                    }`}
                  >
                    {categoryCounts[category.id]}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="relative w-full pb-1 lg:w-44 lg:py-2.5 lg:pb-2.5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A827D]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="w-full rounded-lg bg-[#F5F6F4] py-2 pl-9 pr-8 text-[14px] text-[#1C1F1D] placeholder:text-[#7A827D] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#14533C]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. GROUPED PRODUCT CATALOG */}
      <section id="catalog" className="py-16 lg:py-20">
        <div className="container-page">
          {hasActiveFilters && (
            <div className="mb-10 flex items-center justify-between border-b border-slate-200 pb-4 text-sm text-slate-600">
              <span>
                Showing <strong className="font-semibold text-slate-900">{filteredProducts.length}</strong>{' '}
                of {PRODUCTS.length} products
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="font-medium text-brand-900 hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}

          {groupedSections.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-display text-xl font-semibold text-slate-900">
                No matching products found
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Try another search term or view all {PRODUCTS.length} products.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-lg bg-brand-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-800"
              >
                Show all products
              </button>
            </div>
          ) : (
            <div className="space-y-20">
              {groupedSections.map((section) => (
                <div
                  key={section.category.id}
                  id={`cat-${section.category.id}`}
                  className="scroll-mt-36"
                >
                  {/* Clean Hairline Category Header */}
                  <Reveal>
                    <div className="flex flex-col justify-between gap-2 border-b border-[#D6DBD7] pb-5 sm:flex-row sm:items-end">
                      <div>
                        <h2
                          className="text-2xl font-semibold tracking-[-0.01em] text-[#141816] sm:text-3xl"
                          style={{ fontFamily: 'var(--font-editorial)' }}
                        >
                          {section.category.label}
                        </h2>
                        <p className="mt-1.5 max-w-2xl text-[15px] text-[#2E3431]">
                          {section.category.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-[#3C433F]">
                        {section.count} {section.count === 1 ? 'product' : 'products'}
                      </span>
                    </div>
                  </Reveal>

                  {/* Clean Sub-groups */}
                  <div className="mt-10 space-y-14">
                    {section.subGroups.map((sub) => (
                      <div key={`${activeCategory}-${searchQuery}-${sub.name}`}>
                        <Reveal delay={120}>
                          <div className="mb-6 flex items-baseline gap-2.5">
                            <h3 className="text-[16px] font-bold text-[#141816]">
                              {sub.name}
                            </h3>
                            <span className="text-xs font-medium text-[#4A524D]">
                              {sub.items.length}
                            </span>
                          </div>
                        </Reveal>

                        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                          {sub.items.map((product, idx) => (
                            <ProductCard
                              key={`${activeCategory}|${searchQuery}|${product.slug}`}
                              product={product}
                              animateOnMount={hasActiveFilters}
                              delay={hasActiveFilters ? Math.min(idx * 140, 1120) : (idx % 4) * 160}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. QUIET CORPORATE ENQUIRY STRIP */}
      <section className="border-t border-[#E5E7E4] bg-[#F5F6F4] py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2
              className="text-2xl font-semibold text-[#1C1F1D]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Need product datasheets or bulk supply?
            </h2>
            <p className="mt-1.5 text-[15px] text-[#444A47]">
              Speak with our team for technical documentation, demonstrations, or cooperative
              enquiries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact?type=product"
              className="inline-flex items-center gap-2 rounded-lg bg-[#14533C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0E3F2D]"
            >
              Contact Sales
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact?type=demo"
              className="inline-flex items-center rounded-lg border border-[#C9CEC9] bg-white px-6 py-3 text-sm font-medium text-[#1C1F1D] transition hover:border-[#636A66]"
            >
              Schedule a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
