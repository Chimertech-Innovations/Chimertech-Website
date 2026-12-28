import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal';
import { getProductBySlug, getRelatedProducts, PRODUCT_CATEGORIES } from '../data/products';

// Product Information Page
// Clean corporate layout inspired by Allflex, Labby, Mastatest & Datamars.
// Owner: Tarakesh (Product Information, specifications, benefits, features & enquiry CTA)
// Note: Corporate website only — no cart, checkout, or online payment.

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="bg-white py-24">
        <div className="container-page text-center">
          <h1 className="font-display text-3xl font-bold text-slate-900">Product not found</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
            The product you are looking for does not exist or may have moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
            {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all')
              .slice(0, 3)
              .map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:border-slate-500"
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
    <div className="bg-white font-[var(--font-corp)] text-[#1C1F1D]">
      {/* 1. BREADCRUMB + SPLIT OVERVIEW */}
      <section className="border-b border-[#E5E7E4] py-10 lg:py-16">
        <div className="container-page">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] text-[#636A66]"
          >
            <Link to="/products" className="hover:text-[#14533C]">
              Products
            </Link>
            <span>/</span>
            <Link to={`/products?category=${product.category}`} className="hover:text-[#14533C]">
              {product.categoryLabel}
            </Link>
            <span>/</span>
            <span className="text-[#1C1F1D]">{product.name}</span>
          </nav>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Clean Borderless Image Frame */}
            <div className="reveal-load lg:col-span-6" style={{ '--reveal-delay': '100ms' }}>
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-[#F5F6F4] p-8 sm:p-12">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Clean Typographic Product Info */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p
                  className="reveal-load text-[13px] font-semibold tracking-wide text-[#0E3F2D]"
                  style={{ '--reveal-delay': '220ms' }}
                >
                  {product.group}
                </p>
                <h1
                  className="reveal-load mt-2.5 text-3xl font-semibold leading-[1.18] tracking-[-0.01em] text-[#141816] sm:text-4xl"
                  style={{ fontFamily: 'var(--font-editorial)', '--reveal-delay': '400ms' }}
                >
                  {product.name}
                </h1>
                <p
                  className="reveal-load mt-4 text-[16px] leading-[1.65] text-[#2E3431]"
                  style={{ '--reveal-delay': '600ms' }}
                >
                  {product.summary}
                </p>
              </div>

              <div
                className="reveal-load flex flex-wrap gap-3 pt-1"
                style={{ '--reveal-delay': '800ms' }}
              >
                <Link
                  to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#14533C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0E3F2D]"
                >
                  Request Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/contact?type=demo&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center rounded-lg border border-[#C9CEC9] bg-white px-6 py-3 text-sm font-medium text-[#1C1F1D] transition hover:border-[#636A66]"
                >
                  Schedule a Demo
                </Link>
              </div>

              {/* Minimal Hairline Specifications Table */}
              <div className="pt-4">
                <dl className="divide-y divide-[#E5E7E4] border-t border-[#E5E7E4]">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-[14.5px]"
                    >
                      <dt className="text-[#636A66]">{spec.label}</dt>
                      <dd className="text-right font-medium text-[#1C1F1D]">{spec.value}</dd>
                    </div>
                  ))}
                  {product.sourceUrl && (
                    <div className="flex items-center justify-between gap-4 py-3.5 text-[14.5px]">
                      <dt className="text-[#636A66]">Reference</dt>
                      <dd>
                        <a
                          href={product.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#14533C] hover:underline"
                        >
                          Official listing
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DESCRIPTION & KEY HIGHLIGHTS — OPEN 2-COLUMN TYPOGRAPHY */}
      <section className="border-b border-[#E5E7E4] py-16 lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2
              className="text-2xl font-semibold text-[#141816]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Overview
            </h2>
            <div className="mt-5 whitespace-pre-line text-[16px] leading-[1.72] text-[#2E3431]">
              {product.description}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <h2
              className="text-2xl font-semibold text-[#141816]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Key Highlights
            </h2>
            {product.highlights.length > 0 ? (
              <ul className="mt-5 space-y-3.5 border-t border-[#E5E7E4] pt-5 text-[15.5px] leading-[1.65] text-[#2E3431]">
                {product.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533C]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-[15px] leading-relaxed text-[#444A47]">
                Contact Chimertech to request detailed technical documentation for {product.name}.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* 3. RELATED PRODUCTS */}
      <section className="py-16 lg:py-20">
        <div className="container-page">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-[#E5E7E4] pb-4">
              <h2
                className="text-2xl font-semibold text-[#141816]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Related Products
              </h2>
              <Link
                to={`/products?category=${product.category}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#14533C] hover:underline"
              >
                View category
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 150}>
                <article className="group flex flex-col">
                  <Link
                    to={`/products/${item.slug}`}
                    className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-[#F5F6F4] p-6 transition-colors group-hover:bg-[#ECEFED]"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="mt-4">
                    <Link to={`/products/${item.slug}`}>
                      <h3 className="line-clamp-2 text-[15px] font-semibold text-[#1C1F1D] group-hover:text-[#14533C]">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="mt-1 line-clamp-1 text-[13.5px] text-[#5B635E]">{item.summary}</p>
                    <Link
                      to={`/products/${item.slug}`}
                      className="mt-2.5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#14533C] hover:text-[#0C3828]"
                    >
                      View details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
