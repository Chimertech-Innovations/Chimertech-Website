import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Layers,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import {
  COMPANY,
  INCUBATION_PARTNERS,
  KEY_STATS,
  WHY_CHOOSE_US,
} from '../data/company';
import { PRODUCTS } from '../data/products';
import { ECOSYSTEM_PILLARS } from '../data/ecosystem';

// Home Page
// Owner: Sheri (Company identity and first impression)
// TODO (Sheri):
// 1. Add real high-resolution dairy farm / Quadmastest photography in the Hero visual panel.
// 2. Refine headlines, CTA labels, and testimonials with final brand copy.
// 3. Add partner / incubation institution logos to the trust strip.

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.22),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.18),transparent_45%)]" />
        <div className="container-page relative py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                India’s Smart Dairy Health &amp; Diagnostics Pioneer
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Protecting Every Drop of Milk with{' '}
                <span className="text-emerald-300">Reagent-Free</span> Precision.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {COMPANY.name} combines point-of-care veterinary diagnostics, antibiotic-free udder
                care, and a connected phygital ecosystem to help dairy farms, cooperatives, and
                veterinarians detect mastitis early and safeguard herd productivity.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-brand-950 shadow-sm transition hover:bg-emerald-300"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?type=demo"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Request a Product Demo
                </Link>
              </div>
            </div>

            {/* Hero Visual Card (Placeholder for Quadmastest / Farm Hero Image) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      Flagship Innovation
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-white">
                      Quadmastest Platform
                    </h2>
                  </div>
                  <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                    Reagent-Free
                  </span>
                </div>

                {/* TODO (Sheri): Replace this visual block with product/farm hero image */}
                <div className="mt-5 flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300/30 bg-brand-900/60 p-6 text-center">
                  <Stethoscope className="h-12 w-12 text-emerald-300" />
                  <p className="mt-3 text-sm font-semibold text-white">
                    Hero Product / Dairy Farm Visual
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Replace with Quadmastest device or dairy parlor image
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 text-left">
                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="text-lg font-bold text-emerald-300">~98.6%</p>
                    <p className="text-xs text-slate-300">SCC-mapped accuracy</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <p className="text-lg font-bold text-emerald-300">4 Quarters</p>
                    <p className="text-xs text-slate-300">Individual rapid scan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY STATISTICS STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-page py-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-brand-600 pl-5">
                <p className="font-display text-3xl font-extrabold text-brand-900 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{stat.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPANY INTRODUCTION & INCUBATION TRUST */}
      <section className="section-pad">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="Who We Are"
                title="Bridging Deep-Tech Biotechnology and Rural Dairy Farming"
                description="Headquartered in Chennai, Chimertech Private Limited builds rapid, non-invasive, and cost-effective animal healthcare technologies. Our mission is to protect dairy farmer livelihoods, improve milk quality, and reduce antibiotic misuse across India."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-brand-700 hover:text-brand-900"
                >
                  Explore Our Technology
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-800">
                Research &amp; Incubation Backing
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                Validated Across India’s Leading Institutions
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {INCUBATION_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="rounded-xl border border-slate-100 bg-[#F8FAF8] p-4"
                  >
                    <p className="font-display text-sm font-bold text-brand-900">{partner.name}</p>
                    <p className="mt-1 text-xs text-slate-600">{partner.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS PREVIEW */}
      <section className="section-pad bg-white border-y border-slate-200">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Products & Diagnostics"
              title="Science-Backed Solutions for Every Stage of Udder Health"
              description="From reagent-free mastitis detection to polyherbal care and rapid pregnancy test kits."
            />
            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-brand-950"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <article
                key={product.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 transition hover:border-brand-600/50 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900">
                    {product.badge}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {product.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-brand-950"
                  >
                    Product Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="text-xs font-semibold text-slate-500 hover:text-brand-800"
                  >
                    Enquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PHYGITAL ECOSYSTEM & TECHNOLOGY PREVIEW */}
      <section className="section-pad">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Phygital Ecosystem"
            title="Connecting Farms, Field Vets, and AI Intelligence"
            description="Beyond hardware, Chimertech delivers an integrated network that links physical care with real-time herd health data."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ECOSYSTEM_PILLARS.map((pillar, idx) => {
              const Icon = idx === 0 ? Layers : idx === 1 ? FlaskConical : Cpu;
              return (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-700">
                    {pillar.badge}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                    {pillar.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 rounded-full border border-brand-900 px-6 py-3 text-sm font-semibold text-brand-900 transition hover:bg-brand-900 hover:text-white"
            >
              Explore the Phygital Ecosystem
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE CHIMERTECH */}
      <section className="section-pad bg-brand-950 text-white">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="Why Choose Chimertech"
            title="Built for Field Realities, Validated by Science"
            description="Designed alongside dairy farmers and veterinarians to deliver measurable improvements in milk quality, herd longevity, and farm profitability."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CORPORATE ENQUIRY CTA BANNER */}
      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="rounded-3xl bg-gradient-to-br from-brand-900 to-brand-950 px-8 py-12 text-center text-white sm:px-14 sm:py-16">
            <ShieldCheck className="mx-auto h-10 w-10 text-emerald-300" />
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Ready to Transform Dairy Health Across Your Network?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
              Speak with our team about Quadmastest deployments, cooperative clean-milk programs,
              PashuCentral franchise partnerships, or veterinary product enquiries.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Services &amp; Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
