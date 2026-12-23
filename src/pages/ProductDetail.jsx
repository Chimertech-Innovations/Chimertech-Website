import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Package, ShieldCheck } from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';

// Product Information Page
// Owner: Tarakesh (Product Information, specifications, benefits, features & enquiry CTA)
// TODO (Tarakesh):
// 1. Add product image gallery / technical brochure download button.
// 2. Verify detailed technical specs against official product datasheets.

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="section-pad">
        <div className="container-page text-center">
          <h1 className="font-display text-3xl font-bold text-slate-900">Product Not Found</h1>
          <p className="mt-3 text-slate-600">
            The product you are looking for does not exist or may have moved.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Products
          </Link>
        </div>
      </section>
    );
  }

  const relatedProducts = PRODUCTS.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <div>
      {/* Top Breadcrumb + Product Overview */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="container-page">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            {/* Visual Panel */}
            <div className="lg:col-span-6">
              {/* TODO (Tarakesh): Replace with high-res product photo */}
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-[#F8FAF8] p-10 text-center">
                <Package className="h-14 w-14 text-brand-800" />
                <p className="mt-4 font-display text-lg font-bold text-slate-900">
                  {product.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  High-resolution product image placeholder
                </p>
              </div>
            </div>

            {/* Product Summary & Enquiry CTA */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900">
                  {product.categoryLabel}
                </span>
                <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                  {product.badge}
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {product.name}
              </h1>

              <p className="text-lg font-medium text-brand-900">{product.tagline}</p>

              <p className="text-base leading-relaxed text-slate-600">{product.description}</p>

              <div className="flex flex-wrap gap-4 pt-3">
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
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
            </div>
          </div>
        </div>
      </section>

      {/* Features, Benefits & Specifications */}
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          {/* Features & Benefits */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-slate-900">Key Features</h2>
              <ul className="mt-5 space-y-3.5">
                {product.highlights.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Clinical &amp; Farm Benefits
              </h2>
              <ul className="mt-5 space-y-3.5">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-slate-700">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Technical Specifications
              </h2>
              <dl className="mt-6 divide-y divide-slate-100">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-900">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-white border-t border-slate-200 py-16">
        <div className="container-page">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Explore Other Solutions
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 transition hover:border-brand-600/50 hover:bg-white"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                  {item.categoryLabel}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 group-hover:text-brand-900">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
