import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import Reveal, { BackToTop, ScrollProgress } from '../components/Reveal';
import { getProductBySlug, getRelatedProducts, PRODUCT_CATEGORIES } from '../data/products';

// Product Information Page — Plain white image backgrounds, green accent, Manrope typography,
// smooth zoom on images & text (desktop hover + mobile active).

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="bg-white py-28 font-[var(--font-corp)]">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h1 className="text-3xl font-extrabold text-[#0F172A]">Product not found</h1>
          <p className="mt-3 text-[15.5px] text-[#475569]">
            The requested product could not be found in the official catalogue.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-md bg-[#0B4F3A] px-6 py-3 text-sm font-bold text-white hover:bg-[#073326]"
            >
              <ArrowLeft className="h-4 w-4" />
              Our Product Categories
            </Link>
            {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all')
              .slice(0, 3)
              .map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="inline-flex items-center rounded-md border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0B4F3A] hover:text-[#0B4F3A]"
                >
                  {cat.shortLabel}
                </Link>
              ))}
          </div>
        </div>
      </section>
    );
  }

  const relatedProducts = getRelatedProducts(product, 3);
  const mainImgSrc =
    product.slug === 'quadmastest' ? '/images/technology/quadmastest-cutout.webp' : product.image;

  return (
    <div className="min-h-screen bg-white font-[var(--font-corp)] text-[#0F172A]">
      <ScrollProgress />
      <BackToTop />

      {/* 1. PLAIN WHITE PRODUCT SHOWCASE */}
      <section className="border-b border-[#E5EAE7] bg-white py-10 lg:py-14">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-[13px] text-[#64748B]"
          >
            <Link to="/products" className="hover:text-[#0B4F3A]">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to={`/products?category=${product.category}`} className="hover:text-[#0B4F3A]">
              {product.categoryLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              to={`/products?category=${product.category}&sub=${encodeURIComponent(product.group)}`}
              className="hover:text-[#0B4F3A]"
            >
              {product.group}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0F172A]">{product.name}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Plain White Image Stage with Zoom — single frame, no nested box */}
            <div className="reveal-load lg:col-span-6">
              <div className="group flex h-[340px] w-full items-center justify-center overflow-hidden bg-white p-8 sm:h-[420px] lg:h-[460px]">
                <img
                  src={mainImgSrc}
                  alt={product.imageAlt}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.08] group-active:scale-[1.05]"
                />
              </div>
            </div>

            {/* Product Summary & Specs */}
            <div className="reveal-load lg:col-span-6" style={{ '--reveal-delay': '80ms' }}>
              <p className="text-[12.5px] font-bold uppercase tracking-[0.09em] text-[#0B4F3A]">
                {product.group}
              </p>
              <h1
                className="mt-2 text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                {product.name}
              </h1>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#475569]">{product.summary}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B4F3A] px-6 py-3 text-[14.5px] font-bold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-[#063225] active:scale-[0.98]"
                >
                  Request Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/contact?type=demo&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center rounded-md border-2 border-[#0B4F3A] bg-white px-6 py-3 text-[14.5px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.04] hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
                >
                  Schedule a Demo
                </Link>
              </div>

              <div className="mt-9 overflow-hidden rounded-lg border border-[#DCE5E0] bg-white">
                <div className="border-b border-[#DCE5E0] bg-[#F4F8F6] px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B4F3A]">
                  Product Details
                </div>
                <dl className="divide-y divide-[#E5EAE7]">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-[14px]"
                    >
                      <dt className="text-[#64748B]">{spec.label}</dt>
                      <dd className="text-right font-semibold text-[#0F172A]">{spec.value}</dd>
                    </div>
                  ))}
                  {product.sourceUrl && (
                    <div className="flex items-center justify-between gap-4 px-4 py-3 text-[14px]">
                      <dt className="text-[#64748B]">Reference</dt>
                      <dd>
                        <a
                          href={product.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#0B4F3A] hover:underline"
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

      {/* 2. DESCRIPTION & KEY FEATURES */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1380px] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-7">
            <h2
              className="border-b border-[#DCE5E0] pb-3 text-2xl font-extrabold text-[#0B4F3A]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Overview
            </h2>
            <div className="mt-5 whitespace-pre-line text-[16px] leading-[1.78] text-[#334155]">
              {product.description}
            </div>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-5">
            <h2
              className="border-b border-[#DCE5E0] pb-3 text-2xl font-extrabold text-[#0B4F3A]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Key Features
            </h2>
            {product.highlights.length > 0 ? (
              <ul className="mt-5 divide-y divide-[#EFF3F0]">
                {product.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 py-3 text-[15px] leading-relaxed text-[#334155]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B4F3A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-[15px] leading-relaxed text-[#475569]">
                Contact Chimertech to request technical documentation and specifications for{' '}
                {product.name}.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* 3. RELATED PRODUCTS (Plain White Stages + Zoom) */}
      <section className="border-t border-[#E5EAE7] bg-white py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#DCE5E0] pb-3">
            <h2
              className="text-2xl font-extrabold text-[#0B4F3A]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Related Products
            </h2>
            <Link
              to={`/products?category=${product.category}`}
              className="inline-flex items-center gap-1 text-[14px] font-bold text-[#0B4F3A] hover:underline"
            >
              View category
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-[#E5EAE7] bg-[#E5EAE7] md:grid-cols-3">
            {relatedProducts.map((item) => {
              const relImg =
                item.slug === 'quadmastest'
                  ? '/images/technology/quadmastest-cutout.webp'
                  : item.image;
              return (
                <article
                  key={item.slug}
                  className="group flex h-full flex-col bg-white p-5 transition-colors hover:bg-[#F9FBFA]"
                >
                  <Link
                    to={`/products/${item.slug}`}
                    className="flex h-52 w-full items-center justify-center overflow-hidden bg-white p-4"
                  >
                    <img
                      src={relImg}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.08] group-active:scale-[1.05]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col pt-4">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#0B4F3A]">
                      {item.group}
                    </p>
                    <Link to={`/products/${item.slug}`}>
                      <h3 className="origin-left mt-1.5 line-clamp-2 text-[16px] font-bold text-[#0F172A] transition-all duration-200 group-hover:scale-[1.02] group-hover:text-[#0B4F3A]">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="mb-4 mt-1.5 line-clamp-2 text-[14px] text-[#475569]">
                      {item.summary}
                    </p>
                    <Link
                      to={`/products/${item.slug}`}
                      className="mt-auto inline-flex items-center gap-1 border-t border-[#E5EAE7] pt-3.5 text-[13.5px] font-bold text-[#0B4F3A] hover:underline"
                    >
                      Specifications
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
