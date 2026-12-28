import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import Reveal, { BackToTop, ScrollProgress } from '../components/Reveal';
import { getProductBySlug, getRelatedProducts, PRODUCT_CATEGORIES } from '../data/products';

// Product Information Page — Editorial Dossier Layout
// Inspired by Mastatest, Labby, Allflex & Datamars Livestock.
// Owner: Tarakesh (Product Information, specifications, benefits, features & enquiry CTA)
// Note: Corporate website only — no cart, checkout, or online payment.

const FULL_BLEED_STYLES = {
  'pregkine-bovine-pregnancy-rapid-test-kit-pack-of-10': 'bg-[#171918] p-4',
  'rfid-eartags-pack-of-10': 'bg-[#DCE4E8] p-0',
};

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="bg-[#F6F7F4] py-28">
        <div className="container-page text-center">
          <h1
            className="text-3xl font-semibold text-[#141816]"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            Product not found
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#4E5651]">
            The product you are looking for does not exist or may have moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B281E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#14533C]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Catalog
            </Link>
            {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all')
              .slice(0, 3)
              .map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="inline-flex items-center rounded-lg border border-[#C9CEC9] bg-white px-5 py-3 text-sm font-medium text-[#1C1F1D] hover:border-[#636A66]"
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
  const specialFrame = FULL_BLEED_STYLES[product.slug];
  const isCover = specialFrame === 'bg-[#DCE4E8] p-0';

  return (
    <div className="bg-[#F6F7F4] font-[var(--font-corp)] text-[#141816]">
      <ScrollProgress />
      <BackToTop />
      {/* 1. SOFT WARM-STONE SHOWCASE BAND (Dedicated self-contained single frame) */}
      <section className="flex items-center border-b border-[#E3E7E3] bg-[#F2F4F1] py-8 lg:min-h-[min(calc(100vh-80px),680px)] lg:py-10">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="reveal-load flex flex-wrap items-center gap-2 text-[12.5px] text-[#525A55]"
            style={{ '--reveal-delay': '100ms' }}
          >
            <Link to="/products" className="hover:text-[#0B281E]">
              Products
            </Link>
            <span>/</span>
            <Link to={`/products?category=${product.category}`} className="hover:text-[#0B281E]">
              {product.categoryLabel}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#141816]">{product.name}</span>
          </nav>

          <div className="mt-4 grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Large Crisp White Product Stage */}
            <div className="reveal-load lg:col-span-6" style={{ '--reveal-delay': '220ms' }}>
              <div
                className={`flex h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E3E7E3] shadow-[0_10px_28px_rgba(11,40,30,0.06)] sm:h-[380px] lg:h-[420px] ${
                  specialFrame || 'bg-white p-6 sm:p-8'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className={`max-h-full max-w-full ${
                    isCover
                      ? 'h-full w-full object-cover'
                      : specialFrame
                        ? 'rounded-xl object-contain'
                        : 'hero-float rounded-xl object-contain'
                  }`}
                />
              </div>
            </div>

            {/* Executive Summary Panel */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E3E7E3] bg-white p-5 shadow-sm sm:p-7">
                <p
                  className="reveal-load text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]"
                  style={{ '--reveal-delay': '320ms' }}
                >
                  {product.group}
                </p>
                <h1
                  className="reveal-load mt-1.5 text-2xl font-semibold leading-[1.15] tracking-[-0.015em] text-[#141816] [text-wrap:balance] sm:text-3xl"
                  style={{ fontFamily: 'var(--font-editorial)', '--reveal-delay': '480ms' }}
                >
                  {product.name}
                </h1>
                <p
                  className="reveal-load mt-2.5 text-[14.5px] leading-[1.6] text-[#3F4642]"
                  style={{ '--reveal-delay': '660ms' }}
                >
                  {product.summary}
                </p>

                <div
                  className="reveal-load mt-5 flex flex-wrap gap-2.5"
                  style={{ '--reveal-delay': '840ms' }}
                >
                  <Link
                    to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
                    className="btn-sheen group inline-flex items-center gap-2 rounded-lg bg-[#0B281E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#14533C] active:scale-[0.97]"
                  >
                    Request Enquiry
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={`/contact?type=demo&product=${encodeURIComponent(product.name)}`}
                    className="inline-flex items-center rounded-lg border border-[#CDD4CF] bg-white px-5 py-2.5 text-sm font-medium text-[#141816] transition hover:border-[#636A66]"
                  >
                    Schedule a Demo
                  </Link>
                </div>

                {/* Metadata Rows */}
                <dl className="mt-5 divide-y divide-[#ECEFEC] border-t border-[#ECEFEC]">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="-mx-2 flex items-center justify-between gap-4 rounded-lg px-2 py-2.5 text-[13.5px] transition-colors hover:bg-[#F5F8F5]"
                    >
                      <dt className="text-[#5A625D]">{spec.label}</dt>
                      <dd className="text-right font-semibold text-[#141816]">{spec.value}</dd>
                    </div>
                  ))}
                  {product.sourceUrl && (
                    <div className="flex items-center justify-between gap-4 py-2.5 text-[13.5px]">
                      <dt className="text-[#5A625D]">Source</dt>
                      <dd>
                        <a
                          href={product.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#14533C] hover:underline"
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

      {/* 2. OVERVIEW & KEY HIGHLIGHTS DOSSIER */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1380px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
              Description
            </p>
            <h2
              className="mt-1.5 text-2xl font-semibold text-[#141816]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Product overview
            </h2>
            <div className="mt-3.5 whitespace-pre-line text-[15px] leading-[1.68] text-[#3F4642]">
              {product.description}
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E3E7E3] bg-[#F8F9F8] p-5 sm:p-6">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                Highlights
              </p>
              <h2
                className="mt-1.5 text-xl font-semibold text-[#141816]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Key features
              </h2>
              {product.highlights.length > 0 ? (
                <ul className="mt-3.5 space-y-2.5 text-[14px] leading-[1.55] text-[#2A312D]">
                  {product.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533C]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#4E5651]">
                  Contact Chimertech to request technical specifications and documentation for{' '}
                  {product.name}.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. RELATED PRODUCTS (Spacious 3-Column Shelf) */}
      <section className="border-t border-[#E3E7E3] py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-[#D8DDD9] pb-3">
              <h2
                className="text-xl font-semibold text-[#141816] sm:text-2xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Related products
              </h2>
              <Link
                to={`/products?category=${product.category}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#14533C] hover:underline"
              >
                View category
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedProducts.map((item, idx) => {
              const relSpecial = FULL_BLEED_STYLES[item.slug];
              const relCover = relSpecial === 'bg-[#DCE4E8] p-0';
              return (
                <Reveal key={item.slug} delay={idx * 75} className="h-full">
                  <article className="card-accent-top group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD0C6] hover:shadow-[0_14px_34px_rgba(11,40,30,0.09)]">
                    <Link
                      to={`/products/${item.slug}`}
                      className={`flex h-48 w-full items-center justify-center overflow-hidden border-b border-[#EDF0ED] sm:h-52 ${
                        relSpecial || 'bg-white p-4'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className={`transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                          relCover
                            ? 'h-full w-full object-cover'
                            : relSpecial
                              ? 'max-h-full max-w-full rounded-lg object-contain'
                              : 'max-h-full max-w-full rounded-xl object-contain'
                        }`}
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                        {item.group}
                      </p>
                      <Link to={`/products/${item.slug}`}>
                        <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold text-[#141816] group-hover:text-[#14533C]">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="mb-3.5 mt-1.5 line-clamp-2 text-[13px] leading-[1.45] text-[#4E5651]">
                        {item.summary}
                      </p>
                      <Link
                        to={`/products/${item.slug}`}
                        className="mt-auto inline-flex items-center gap-1 border-t border-[#EDF0ED] pt-3 text-[12.5px] font-semibold text-[#14533C] hover:text-[#0B281E]"
                      >
                        View details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
