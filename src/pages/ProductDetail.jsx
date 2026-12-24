import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileDown,
} from 'lucide-react';
import { getProductBySlug, getRelatedProducts, PRODUCT_CATEGORIES } from '../data/products';

// Product Information Page
// Displays official Chimertech product details, highlights, and enquiry CTAs.
// Owner: Tarakesh (Product Information, specifications, benefits, features & enquiry CTA)
// Note: Corporate website only — no cart, checkout, or online payment.

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="section-pad">
        <div className="container-page text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-semibold text-brand-900">
            Product Catalog
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-slate-900">
            Product Not Found
          </h1>
          <p className="mx-auto mt-3 max-w-md text-slate-600">
            The product you are looking for does not exist or may have moved. Browse our categories
            below to find it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Products
            </Link>
            {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all')
              .slice(0, 4)
              .map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-brand-800 hover:text-brand-900"
                >
                  {cat.shortLabel}
                </Link>
              ))}
          </div>
        </div>
      </section>
    );
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <div>
      {/* 1. BREADCRUMB + PRODUCT OVERVIEW */}
      <section className="border-b border-slate-200 bg-white py-10 lg:py-16">
        <div className="container-page">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
          >
            <Link to="/" className="hover:text-brand-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link to="/products" className="hover:text-brand-900">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link to={`/products?category=${product.category}`} className="hover:text-brand-900">
              {product.categoryLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-semibold text-slate-900">{product.name}</span>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Official Product Image */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex aspect-square items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Product Details & Enquiry CTAs */}
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={`/products?category=${product.category}`}
                  className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900 transition hover:bg-brand-200/70"
                >
                  {product.categoryLabel}
                </Link>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                  {product.group}
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {product.name}
              </h1>

              {/* Primary CTA Group */}
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
                >
                  Request Product Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/contact?type=demo&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-brand-800 hover:text-brand-900"
                >
                  Schedule a Demo
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <Link
                  to={`/contact?type=product&subject=${encodeURIComponent(
                    `Technical datasheet request for ${product.name}`
                  )}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-800 hover:text-brand-950"
                >
                  <FileDown className="h-4 w-4" />
                  Request Technical Datasheet
                </Link>
                {product.sourceUrl && (
                  <>
                    <span className="text-slate-300">•</span>
                    <a
                      href={product.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-brand-900"
                    >
                      Official Listing
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </>
                )}
              </div>

              {/* Official Details Card */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Product Information
                </h2>
                <dl className="mt-4 divide-y divide-slate-200/80">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-semibold text-slate-900">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OFFICIAL DESCRIPTION & HIGHLIGHTS */}
      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-slate-900">Description</h2>
            <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
              {product.description}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-slate-900">Key Highlights</h2>
            {product.highlights.length > 0 ? (
              <ul className="mt-5 space-y-3">
                {product.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Contact Chimertech to request detailed technical specifications and product
                documentation for {product.name}.
              </p>
            )}

            <Link
              to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Enquire About {product.name}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. RELATED PRODUCTS IN SAME GROUP / CATEGORY */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
                Same Group &amp; Category
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                Related Products
              </h2>
            </div>
            <Link
              to={`/products?category=${product.category}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-brand-950"
            >
              More in {product.categoryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAF8] transition hover:border-brand-600/50 hover:bg-white hover:shadow-md"
              >
                <div className="flex aspect-[4/3] items-center justify-center border-b border-slate-100 bg-white p-4">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-700">
                    {item.group}
                  </p>
                  <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold text-slate-900 group-hover:text-brand-900">
                    {item.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-800">
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
