import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Package } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';

// Products & Product Categories Page
// Owner: Tarakesh (Products, Product Categories, Product Information, Technology)
// Note: Corporate website only — use Enquiry CTAs (no cart, checkout, or online payment).
// TODO (Tarakesh):
// 1. Add real product images to /public/images/products/ and render them in each product card.
// 2. Expand product catalog items and downloadable brochure links in src/data/products.js.

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-brand-950 py-16 text-white lg:py-24">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="Product Portfolio"
            title="Diagnostics, Udder Hygiene & Smart Herd Solutions"
            description="Explore Chimertech’s complete range of reagent-free mastitis detection devices, rapid veterinary test kits, polyherbal udder care formulations, and precision farm equipment."
          />
        </div>
      </section>

      {/* Category Filter + Product Grid */}
      <section className="section-pad">
        <div className="container-page">
          {/* Category Tabs */}
          <div
            className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6"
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
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    isSelected
                      ? 'bg-brand-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-700 hover:text-brand-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Product Cards */}
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-brand-600/50 hover:shadow-md"
              >
                {/* TODO (Tarakesh): Replace placeholder with actual product image */}
                <div className="relative flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-brand-50 to-slate-100 p-6 text-center">
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-900 shadow-xs">
                    {product.badge}
                  </span>
                  <Package className="h-10 w-10 text-brand-700" />
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    Product Image Placeholder
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                      {product.categoryLabel}
                    </p>
                    <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                      {product.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {product.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {product.highlights.slice(0, 2).map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-800"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/contact?product=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-brand-800 hover:text-brand-900"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk / Institutional Enquiry Banner */}
      <section className="bg-white border-t border-slate-200 py-14">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Looking for Bulk Dairy Cooperative or Veterinary Supply?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Request technical datasheets, institutional pricing, or an on-farm product
              demonstration.
            </p>
          </div>
          <Link
            to="/contact?type=product"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Submit Product Enquiry
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
