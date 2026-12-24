import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  FileText,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';

// Products & Product Categories Page
// Displays all 92 official products from chimertech.com, grouped by category and product group.
// Owner: Tarakesh (Products, Product Categories, Product Information, Technology)
// Note: Corporate website only — Enquiry & Demo CTAs only (no cart, checkout, or payment).

function ProductCard({ product, viewMode = 'grid' }) {
  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-brand-600/50 hover:shadow-md sm:flex-row">
        <Link
          to={`/products/${product.slug}`}
          className="flex aspect-[4/3] w-full shrink-0 items-center justify-center border-b border-slate-100 bg-white p-4 sm:aspect-square sm:w-44 sm:border-b-0 sm:border-r"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="uppercase tracking-wider text-brand-700">
                {product.categoryLabel}
              </span>
              <span className="text-slate-300">•</span>
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-brand-900">
                {product.group}
              </span>
            </div>

            <Link to={`/products/${product.slug}`}>
              <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-brand-800">
                {product.name}
              </h3>
            </Link>

            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {product.summary}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-800"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-800 hover:text-brand-900"
            >
              Enquire
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-600/50 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-slate-100 bg-white p-4"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-brand-50/95 px-2.5 py-1 text-[10px] font-bold text-brand-900 ring-1 ring-brand-200/70 backdrop-blur">
          {product.group}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-700">
            {product.categoryLabel}
          </p>
          <Link to={`/products/${product.slug}`}>
            <h3 className="mt-1 line-clamp-2 font-display text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand-800">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
            {product.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-800"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-800 hover:text-brand-900"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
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
  const [viewMode, setViewMode] = useState('grid');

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

  const showcaseCategories = PRODUCT_CATEGORIES.filter((c) => c.id !== 'all');
  const hasActiveFilters = activeCategory !== 'all' || searchQuery.trim() !== '';

  function selectCategory(id, shouldScroll = false) {
    setActiveCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: id }, { replace: true });
    }
    if (shouldScroll) {
      const target = document.getElementById('catalog');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function resetFilters() {
    setActiveCategory('all');
    setSearchQuery('');
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  }

  return (
    <div>
      {/* 1. PAGE HERO */}
      <section className="relative overflow-hidden bg-brand-950 py-16 text-white lg:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.2),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.14),transparent_45%)]" />
        <div className="container-page relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Product Portfolio
              </span>
              <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Diagnostics, Udder Care &amp;{' '}
                <span className="text-emerald-300">Smart Dairy</span> Equipment
              </h1>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                Explore Chimertech’s range of mastitis detection devices, udder hygiene solutions,
                rapid diagnostic kits, livestock supplements, milking machinery, breeding tools, and
                veterinary care equipment.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Our Technology
                </Link>
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-3 sm:w-72">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <p className="font-display text-3xl font-extrabold text-emerald-300">
                  {PRODUCTS.length}
                </p>
                <p className="mt-1 text-xs font-semibold text-white">Products</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                <p className="font-display text-3xl font-extrabold text-emerald-300">
                  {showcaseCategories.length}
                </p>
                <p className="mt-1 text-xs font-semibold text-white">Categories</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES OVERVIEW */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="container-page">
          <SectionHeader
            eyebrow="Product Categories"
            title="Explore by Category"
            description="Select a category to filter the catalog, or scroll down to browse our complete range."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {showcaseCategories.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => selectCategory(category.id, true)}
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'border-brand-700 bg-brand-50/50 shadow-md ring-2 ring-brand-700/15'
                      : 'border-slate-200 bg-[#F8FAF8] hover:border-brand-600/50 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-slate-100 bg-white p-3">
                    <img
                      src={category.image}
                      alt={category.label}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-brand-950 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      {categoryCounts[category.id]}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h2 className="font-display text-sm font-bold text-slate-900">
                        {category.label}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {category.description}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-800">
                      View {categoryCounts[category.id]} items
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FILTER TOOLBAR + GROUPED CATALOG OF ALL 92 PRODUCTS */}
      <section id="catalog" className="section-pad scroll-mt-20">
        <div className="container-page">
          {/* Controls */}
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              {/* Category Filter Pills */}
              <div
                className="flex flex-wrap items-center gap-2"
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
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                        isSelected
                          ? 'bg-brand-900 text-white shadow-sm'
                          : 'border border-slate-200 bg-[#F8FAF8] text-slate-700 hover:border-brand-700 hover:text-brand-900'
                      }`}
                    >
                      <span>{category.shortLabel}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isSelected
                            ? 'bg-white/20 text-emerald-200'
                            : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {categoryCounts[category.id]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search + View Toggle */}
              <div className="flex items-center gap-2.5">
                <div className="relative flex-1 xl:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, categories, or keywords..."
                    aria-label="Search products"
                    className="w-full rounded-full border border-slate-200 bg-[#F8FAF8] py-2 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/15"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div
                  className="hidden items-center rounded-full border border-slate-200 bg-[#F8FAF8] p-1 sm:flex"
                  role="group"
                  aria-label="Layout view"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    className={`rounded-full p-2 transition ${
                      viewMode === 'grid'
                        ? 'bg-white text-brand-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                    className={`rounded-full p-2 transition ${
                      viewMode === 'list'
                        ? 'bg-white text-brand-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
              <span>
                Showing <strong className="text-slate-900">{filteredProducts.length}</strong> of{' '}
                {PRODUCTS.length} products
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-brand-800 underline-offset-2 hover:underline"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Grouped Product Sections */}
          {groupedSections.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Search className="mx-auto h-10 w-10 text-slate-400" />
              <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                No matching products found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Try another search term or reset the category filter to view all {PRODUCTS.length}{' '}
                products.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                Show All {PRODUCTS.length} Products
              </button>
            </div>
          ) : (
            <div className="mt-12 space-y-16">
              {groupedSections.map((section) => (
                <div
                  key={section.category.id}
                  id={`cat-${section.category.id}`}
                  className="scroll-mt-24"
                >
                  {/* Category Banner Header */}
                  <div className="flex flex-col justify-between gap-2 border-b-2 border-brand-900 pb-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
                        Category
                      </p>
                      <h2 className="mt-0.5 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                        {section.category.label}
                      </h2>
                      <p className="mt-1 max-w-2xl text-sm text-slate-600">
                        {section.category.description}
                      </p>
                    </div>
                    <span className="shrink-0 self-start rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold text-brand-900 sm:self-auto">
                      {section.count} {section.count === 1 ? 'Product' : 'Products'}
                    </span>
                  </div>

                  {/* Sub-groups of similar products inside this category */}
                  <div className="mt-8 space-y-10">
                    {section.subGroups.map((sub) => (
                      <div key={sub.name}>
                        <div className="mb-4 flex items-center gap-2.5">
                          <h3 className="font-display text-lg font-bold text-slate-800">
                            {sub.name}
                          </h3>
                          <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                            {sub.items.length}
                          </span>
                        </div>

                        <div
                          className={
                            viewMode === 'list'
                              ? 'flex flex-col gap-4'
                              : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                          }
                        >
                          {sub.items.map((product) => (
                            <ProductCard
                              key={product.slug}
                              product={product}
                              viewMode={viewMode}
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

      {/* 4. INSTITUTIONAL / BULK ENQUIRY BANNER */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-gradient-to-br from-brand-900 to-brand-950 p-8 text-white sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                <FileText className="h-3.5 w-3.5" />
                Dairy Cooperatives, FPOs &amp; Veterinary Supply
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Looking for Product Datasheets or Institutional Enquiries?
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Contact our team for technical datasheets, bulk dairy cooperative supply, or live
                product demonstrations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact?type=product"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
              >
                Submit Product Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact?type=demo"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Schedule a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
