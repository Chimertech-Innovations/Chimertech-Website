import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal';

// Technology Page
// Clean editorial image + text layout inspired by Halter, Labby, Mastatest, Afimilk & Lely.
// Owner: Tarakesh (Product and technology presentation)
// Preserves all verified official Chimertech technologies, copy & imagery verbatim.

const MASTITIS_SOLUTIONS = [
  {
    stage: 'For Prevention',
    name: 'FINE KINE',
    slug: 'fine-kine',
    image: '/images/products/finekine.webp',
    description: 'Fine-Kine is a teat sealant for post-milking udder hygiene.',
  },
  {
    stage: 'For Detection',
    name: 'QUADMASTEST',
    slug: 'quadmastest',
    image: '/images/products/quadmastest.webp',
    description: 'Quadmastest is a reagent free Subclinical mastitis detection device.',
  },
  {
    stage: 'For Treatment',
    name: 'MASTOVEDA',
    slug: 'mastoveda',
    image: '/images/products/mastoveda.webp',
    description:
      'Mastoveda is a Polyherbal anti-inflammatory formulation for faster recovery in Mastitis in cattle.',
  },
];

const MASTITIS_STATUS_LEVELS = [
  {
    status: 'Normal',
    dot: 'bg-emerald-600',
    description:
      'Healthy udder with no signs of mastitis. Continue routine milking and regular monitoring.',
  },
  {
    status: 'Subclinical',
    dot: 'bg-amber-500',
    description:
      'Early-stage mastitis with no visible symptoms. Detect early to prevent milk loss and disease progression.',
  },
  {
    status: 'Clinical',
    dot: 'bg-rose-600',
    description:
      'Active mastitis requiring immediate attention. Visible symptoms are present and prompt treatment is recommended.',
  },
];

const IHERD_MODULES = [
  {
    title: 'Everything Your Dairy Farm Needs, All in One App',
    image: '/images/technology/iherd-farmer-app.webp',
    alt: 'iHerd Farmer App — Smarter Farming Starts Here',
    description:
      'iHerd empowers dairy farmers with intelligent digital tools to simplify everyday farm operations. From managing individual cattle records to booking veterinarians, tracking vaccinations, monitoring breeding, and accessing trusted marketplaces, everything you need is available in one seamless platform.',
  },
  {
    title: 'Deliver Better Care. Anytime. Anywhere.',
    image: '/images/technology/iherd-vet-app.webp',
    alt: 'iHerd Veterinarian App — Expert Care for Every Animal',
    description:
      "Empower your veterinary practice with iHerd's intelligent platform designed to connect you with dairy farmers, streamline consultations, manage patient records, and improve herd health. From teleconsultations to on-farm visits, iHerd gives you the tools to provide faster, smarter, and more efficient livestock care.",
  },
  {
    title: 'Body Condition Score (BCS)',
    image: '/images/technology/iherd-bcs.webp',
    alt: 'iHerd Body Condition Score (BCS) mobile monitoring screen',
    description:
      'Digitally assess, record, and monitor the Body Condition Score (BCS) of every animal. Make smarter feeding, breeding, and health management decisions with real-time insights and historical performance tracking.',
  },
  {
    title: 'Grow Your Livestock Business with iHerd',
    image: '/images/technology/iherd-seller-app.webp',
    alt: 'iHerd Seller App — Grow Your Business Serve Farmers Better',
    description:
      'Expand your reach, connect with dairy farmers across India, and manage your livestock business through one intelligent digital marketplace. iHerd helps authorized sellers showcase products, receive orders, manage cattle listings, and grow their business with ease.',
  },
];

const IHERD_SCREENSHOTS = [
  {
    src: '/images/technology/iherd-roles.webp',
    label: 'Choose Your Role',
    alt: 'iHerd role selection screen',
  },
  {
    src: '/images/technology/iherd-screen-dashboard.webp',
    label: 'Farm Dashboard',
    alt: 'iHerd farmer dashboard screenshot',
  },
  {
    src: '/images/technology/iherd-screen-cattle.webp',
    label: 'Cattle Marketplace',
    alt: 'iHerd cattle marketplace screenshot',
  },
  {
    src: '/images/technology/iherd-screen-products.webp',
    label: 'Product Marketplace',
    alt: 'iHerd product marketplace screenshot',
  },
];

const TECH_PILLARS = [
  {
    num: '01',
    title: 'Reagent-Free Mastitis Sensing',
    description:
      'Quadmastest evaluates milk samples without chemical reagents or consumables, detecting subclinical mastitis at ~200,000 somatic cells/mL in roughly 10 seconds with ~98.6% accuracy.',
  },
  {
    num: '02',
    title: 'Antibiotic-Free Theragnostics & AMR Control',
    description:
      'By identifying subclinical inflammation early and pairing diagnostics with polyherbal formulations like Mastoveda, Chimertech helps eliminate indiscriminate antibiotic misuse.',
  },
  {
    num: '03',
    title: 'Quarter-Specific Udder Profiling',
    description:
      'Instead of pooling milk across all four teats, quarter-by-quarter measurement isolates the exact affected quarter—enabling targeted care while preserving healthy milk yield.',
  },
  {
    num: '04',
    title: 'Connected Field-to-Cloud Intelligence',
    description:
      'Diagnostic data from Quadmastest Pro and PashuPartner field visits sync seamlessly with iHerd and PashuX, giving farms and milk unions longitudinal herd health visibility.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Collect Quarter Milk Sample',
    detail: 'Draw a small milk sample from each udder quarter during routine milking.',
  },
  {
    step: '02',
    title: '10-Second Reagent-Free Scan',
    detail: 'Quadmastest analyzes subclinical mastitis markers without chemicals or recurring strips.',
  },
  {
    step: '03',
    title: 'Targeted Herbal & Hygiene Action',
    detail: 'Apply Mastoveda, FineKine, or veterinary care only where needed—protecting milk purity.',
  },
  {
    step: '04',
    title: 'Sync to iHerd & PashuX',
    detail: 'Track herd somatic cell trends, milk yield protection, and compliance over time.',
  },
];

export default function Technology() {
  return (
    <div className="bg-white font-[var(--font-corp)] text-[#1C1F1D]">
      {/* 1. CLEAN SPLIT EDITORIAL HERO */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <p
                className="reveal-load text-[13px] font-semibold tracking-wide text-[#0E3F2D]"
                style={{ '--reveal-delay': '80ms' }}
              >
                Technology &amp; Research
              </p>
              <h1
                className="text-4xl font-semibold leading-[1.15] tracking-[-0.015em] text-[#141816] sm:text-[3.1rem]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                <span className="reveal-load block" style={{ '--reveal-delay': '260ms' }}>
                  Non-invasive veterinary science
                </span>
                <span className="reveal-load block" style={{ '--reveal-delay': '480ms' }}>
                  built for the farm gate.
                </span>
              </h1>
              <p
                className="reveal-load max-w-xl text-[17px] leading-[1.65] text-[#2E3431]"
                style={{ '--reveal-delay': '700ms' }}
              >
                Chimertech translates laboratory-grade diagnostics and botanical science into rugged,
                zero-consumable tools designed for everyday dairy operations.
              </p>
              <div
                className="reveal-load flex flex-wrap items-center gap-5 pt-2"
                style={{ '--reveal-delay': '920ms' }}
              >
                <Link
                  to="/products/quadmastest"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#14533C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0E3F2D]"
                >
                  Explore Quadmastest
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#iherd-app"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14533C] hover:underline"
                >
                  iHerd Mobile App
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="reveal-load lg:col-span-6" style={{ '--reveal-delay': '360ms' }}>
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-[#F5F6F5] p-8 sm:p-12">
                <img
                  src="/images/products/quadmastest-pro.webp"
                  alt="Chimertech Quadmastest Pro with portable wireless thermal printer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCIENTIFIC & TECHNOLOGICAL FOCUS */}
      <section className="bg-[#F5F6F4] py-16 lg:py-20">
        <div className="container-page">
          <Reveal className="max-w-4xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#0E3F2D]">
              Scientific &amp; Technological Focus
            </p>
            <p
              className="mt-4 text-xl font-medium leading-[1.55] text-[#141816] sm:text-2xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Chimertech Private Limited focuses on scientific and technological concepts to create
              sustainable and eco-friendly practices in the field of animal husbandry, veterinary
              science, bioelectronics, biotechnology, and healthcare—developing rapid,
              point-of-care, and non-invasive theragnostic technologies catering to healthcare
              providers and farmers with precision and cost-efficiency.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. MASTITIS MANAGEMENT — 3 CLEAN BORDERLESS COLUMNS */}
      <section className="border-b border-slate-200 py-20 lg:py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#0E3F2D]">
              Mastitis Management
            </p>
            <h2
              className="mt-2.5 text-3xl font-semibold tracking-[-0.01em] text-[#141816] sm:text-4xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              One stop solution for mastitis management
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {MASTITIS_SOLUTIONS.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 170}>
                <article className="group flex flex-col">
                  <Link
                    to={`/products/${item.slug}`}
                    className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-[#F5F6F5] p-8 transition-colors group-hover:bg-[#ECEFED]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E3F2D]">
                    {item.stage}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#141816]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2E3431]">{item.description}</p>
                  <Link
                    to={`/products/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#14533C] hover:underline"
                  >
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ALTERNATING IMAGE + TEXT: QUADMASTEST iQ & MOBILE SYNC */}
      <section id="iot-ecosystem" className="scroll-mt-20 py-20 lg:py-24">
        <div className="container-page space-y-24 lg:space-y-32">
          {/* Row A: QuadMastest iQ */}
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#F5F6F5] p-6 sm:p-8 lg:col-span-6">
              <img
                src="/images/technology/iherd-quarter-map.webp"
                alt="QuadMastest iQ quarter analysis map screen in iHerd app"
                loading="lazy"
                className="mx-auto h-72 w-full object-contain sm:h-80"
              />
              <img
                src="/images/technology/iherd-inline-history.webp"
                alt="iHerd inline QMT mastitis test history screen"
                loading="lazy"
                className="mx-auto h-72 w-full object-contain sm:h-80"
              />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-[13px] font-semibold tracking-wide text-[#14533C]">
                Chimertech IoT’s · QuadMastest iQ
              </p>
              <h2
                className="text-3xl font-semibold leading-[1.18] tracking-[-0.01em] text-[#1C1F1D] sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Smart mastitis detection, connected to your mobile.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Connect QuadMastest iQ directly with the iHerd app to monitor udder health in real
                time. View quarter-wise electrical conductivity (EC), temperature, mastitis status,
                and complete test history instantly from your smartphone—whether you’re on the farm
                or anywhere else.
              </p>

              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Front Left · Front Right · Back Left · Back Right
              </p>

              <dl className="divide-y divide-slate-200 border-t border-slate-200 pt-1">
                {MASTITIS_STATUS_LEVELS.map((lvl) => (
                  <div key={lvl.status} className="flex items-start gap-4 py-3.5 text-sm">
                    <dt className="flex w-28 shrink-0 items-center gap-2 font-semibold text-slate-900">
                      <span className={`h-2 w-2 rounded-full ${lvl.dot}`} />
                      {lvl.status}
                    </dt>
                    <dd className="text-slate-600">{lvl.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          </Reveal>

          {/* Row B: Inline Mastitis Detection */}
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-6">
              <p className="text-[13px] font-semibold tracking-wide text-[#14533C]">
                Chimertech IoT’s
              </p>
              <h2
                className="text-3xl font-semibold leading-[1.18] tracking-[-0.01em] text-[#1C1F1D] sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Inline mastitis detection, every milking.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Automatic mastitis monitoring during milking with real-time animal-wise alerts,
                enabling automated data capture and farm analytics for better productivity and
                decision-making.
              </p>
              <Link
                to="/contact?type=demo&subject=Inline+Mastitis+Detection"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900 hover:underline"
              >
                Enquire about IoT systems
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-[#F5F6F5] p-8">
                <img
                  src="/images/technology/inline-iq-cluster.webp"
                  alt="Chimertech inline iQ mastitis detection milking cluster"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
          </div>
          </Reveal>

          {/* Row C: AI-Powered Inline Milk Analysis */}
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-[#F5F6F5] p-8">
                <img
                  src="/images/technology/ai-inline-milk-analysis.webp"
                  alt="Chimertech AI-powered inline milk analysis milking system with dashboard"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-[13px] font-semibold tracking-wide text-[#14533C]">
                Chimertech IoT’s
              </p>
              <h2
                className="text-3xl font-semibold leading-[1.18] tracking-[-0.01em] text-[#1C1F1D] sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                AI-powered inline milk analysis.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                One connected IoT ecosystem for smarter dairy farming—combining smart quarter-wise
                mastitis testing connected directly to every animal’s iHerd profile with AI-powered
                inline milk analysis for instant quality, composition, and health insights.
              </p>
              <Link
                to="/products/quadmastest"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900 hover:underline"
              >
                Explore Quadmastest
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 5. iHERD MOBILE APP — CLEAN FEATURE SHOWCASE */}
      <section id="iherd-app" className="scroll-mt-20 border-t border-slate-200 bg-[#F5F6F5] py-20 lg:py-24">
        <div className="container-page">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="overflow-hidden rounded-xl bg-white lg:col-span-6">
              <img
                src="/images/technology/iherd-hero.webp"
                alt="Dairy farmer using the official iHerd mobile app"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-right"
              />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-[13px] font-semibold tracking-wide text-[#14533C]">
                iHerd Mobile App
              </p>
              <h2
                className="text-3xl font-semibold leading-[1.18] tracking-[-0.01em] text-[#1C1F1D] sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                iHerd: Kisan Dost, Herd Partner
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Developed by Chimertech Private Limited, iHerd is an integrated digital platform
                connecting dairy farmers to trained Paravets, certified Veterinarians, and
                authorized sellers of Chimertech products for Disease Management, Disease Diagnosis,
                Artificial Insemination, and Vaccination support.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://play.google.com/store/apps/details?id=com.chimertech.iherd&hl=en_IN"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Get iHerd on Google Play
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  to="/contact?type=demo&subject=iHerd+App"
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-500"
                >
                  Request Onboarding
                </Link>
              </div>
            </div>
          </div>
          </Reveal>

          {/* 4 Official iHerd Feature Modules — Clean 2-Column Borderless Layout */}
          <div className="mt-20 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {IHERD_MODULES.map((mod, idx) => (
              <Reveal key={mod.title} delay={idx * 90}>
                <article>
                  <div className="flex aspect-[16/10] w-full items-center justify-center rounded-xl bg-white p-4">
                    <img
                      src={mod.image}
                      alt={mod.alt}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#141816]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2E3431]">{mod.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* App Screenshots Strip */}
          <div className="mt-20 border-t border-slate-300/70 pt-14">
            <Reveal>
              <h3 className="font-display text-xl font-semibold text-[#141816]">
                Inside the iHerd App
              </h3>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {IHERD_SCREENSHOTS.map((shot, idx) => (
                <Reveal key={shot.label} delay={idx * 70}>
                  <div className="text-center">
                    <div className="flex items-center justify-center rounded-xl bg-white p-3">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="h-72 w-full object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs font-medium text-[#2E3431]">{shot.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CORE INNOVATIONS & FIELD WORKFLOW — CLEAN TYPOGRAPHIC LISTS */}
      <section className="py-20 lg:py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-900">
              Core Innovations
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Four Pillars Behind Chimertech’s Diagnostic Precision
            </h2>
          </div>

          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {TECH_PILLARS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 160}>
                <div className="border-t border-slate-200 pt-6">
                  <span className="text-xs font-semibold text-[#0E3F2D]">{item.num}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#141816]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#2E3431]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-24">
            <Reveal>
              <h2
                className="text-2xl font-semibold text-[#141816] sm:text-3xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                From farm-gate screening to actionable herd intelligence
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 160}>
                  <div className="border-t-2 border-[#14533C] pt-5">
                    <span className="text-xs font-semibold text-[#0E3F2D]">{item.step}</span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#141816]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2E3431]">{item.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. RESTRAINED CORPORATE AMR CLOSING BAND */}
      <section className="bg-[#14533C] py-16 text-white lg:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#BCE3D1]">
              Antimicrobial Stewardship
            </p>
            <h2
              className="mt-2.5 text-3xl font-semibold leading-[1.18] tracking-[-0.01em] sm:text-4xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Fighting antimicrobial resistance (AMR) in dairy.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-emerald-50/85 sm:text-base">
              Subclinical mastitis often goes undetected until it becomes severe, triggering heavy
              antibiotic treatments and milk rejection. Early reagent-free screening empowers
              farmers to intervene sooner with herbal and hygiene protocols—protecting consumers,
              cattle, and farm income.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/products/quadmastest"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-900 transition hover:bg-slate-100"
            >
              Explore Quadmastest
            </Link>
            <Link
              to="/contact?type=research"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              R&amp;D Collaboration
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
