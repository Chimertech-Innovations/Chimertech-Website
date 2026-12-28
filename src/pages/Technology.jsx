import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ExternalLink } from 'lucide-react';
import Reveal, { BackToTop, CountUp, ScrollProgress } from '../components/Reveal';

// Technology Page — Bold Enterprise Magazine & Interactive IoT Showcase Layout
// Inspired by Halter, Mastatest, Afimilk, Labby Inc., Lely & Datamars Livestock.
// Owner: Tarakesh (Product and technology presentation)
// Preserves all verified official Chimertech technologies, copy & imagery verbatim.

const HERO_FACTS = [
  { end: 200000, separator: true, label: 'SC/mL threshold' },
  { end: 10, suffix: ' sec', label: 'On-farm result' },
  { end: 98.6, decimals: 1, suffix: '%', label: 'Accuracy' },
  { text: 'Zero', label: 'Reagents required' },
];

const MASTITIS_SOLUTIONS = [
  {
    step: '01',
    stage: 'Prevention',
    name: 'FINE KINE',
    slug: 'fine-kine',
    image: '/images/products/finekine.webp',
    description: 'Fine-Kine is a teat sealant for post-milking udder hygiene.',
  },
  {
    step: '02',
    stage: 'Detection',
    name: 'QUADMASTEST',
    slug: 'quadmastest',
    image: '/images/technology/quadmastest-cutout.webp',
    description: 'Quadmastest is a reagent free Subclinical mastitis detection device.',
  },
  {
    step: '03',
    stage: 'Treatment',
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
    dot: 'bg-emerald-400 text-emerald-400',
    description:
      'Healthy udder with no signs of mastitis. Continue routine milking and regular monitoring.',
  },
  {
    status: 'Subclinical',
    dot: 'bg-amber-400 text-amber-400',
    description:
      'Early-stage mastitis with no visible symptoms. Detect early to prevent milk loss and disease progression.',
  },
  {
    status: 'Clinical',
    dot: 'bg-rose-400 text-rose-400',
    description:
      'Active mastitis requiring immediate attention. Visible symptoms are present and prompt treatment is recommended.',
  },
];

const IOT_TABS = [
  {
    id: 'quadmastest-iq',
    label: 'QuadMastest iQ',
    eyebrow: 'Smart Quarter-Wise Testing',
    title: 'Smart mastitis detection, connected to your mobile.',
    description:
      'Connect QuadMastest iQ directly with the iHerd app to monitor udder health in real time. View quarter-wise electrical conductivity (EC), temperature, mastitis status, and complete test history instantly from your smartphone—whether you’re on the farm or anywhere else.',
    quarters: 'Front Left · Front Right · Back Left · Back Right',
    ctaLabel: 'Explore Quadmastest',
    ctaTo: '/products/quadmastest',
    mode: 'phones',
  },
  {
    id: 'inline-detection',
    label: 'Inline Detection',
    eyebrow: 'Every Milking',
    title: 'Inline mastitis detection, every milking.',
    description:
      'Automatic mastitis monitoring during milking with real-time animal-wise alerts, enabling automated data capture and farm analytics for better productivity and decision-making.',
    ctaLabel: 'Enquire about IoT systems',
    ctaTo: '/contact?type=demo&subject=Inline+Mastitis+Detection',
    image: '/images/technology/inline-iq-cluster.webp',
    alt: 'Chimertech inline iQ mastitis detection milking cluster',
    mode: 'single',
  },
  {
    id: 'ai-milk',
    label: 'AI Milk Analysis',
    eyebrow: 'Inline Intelligence',
    title: 'AI-powered inline milk analysis.',
    description:
      'One connected IoT ecosystem for smarter dairy farming—combining smart quarter-wise mastitis testing connected directly to every animal’s iHerd profile with AI-powered inline milk analysis for instant quality, composition, and health insights.',
    ctaLabel: 'Request technical demo',
    ctaTo: '/contact?type=demo&subject=AI+Inline+Milk+Analysis',
    image: '/images/technology/ai-inline-milk-analysis.webp',
    alt: 'Chimertech AI-powered inline milk analysis milking system with dashboard',
    mode: 'single',
  },
];

const IHERD_POSTERS = [
  {
    role: 'For Farmers',
    title: 'Everything Your Dairy Farm Needs, All in One App',
    image: '/images/technology/iherd-farmer-app.webp',
    alt: 'iHerd Farmer App — Smarter Farming Starts Here',
    description:
      'iHerd empowers dairy farmers with intelligent digital tools to simplify everyday farm operations. From managing individual cattle records to booking veterinarians, tracking vaccinations, monitoring breeding, and accessing trusted marketplaces, everything you need is available in one seamless platform.',
  },
  {
    role: 'For Veterinarians',
    title: 'Deliver Better Care. Anytime. Anywhere.',
    image: '/images/technology/iherd-vet-app.webp',
    alt: 'iHerd Veterinarian App — Expert Care for Every Animal',
    description:
      "Empower your veterinary practice with iHerd's intelligent platform designed to connect you with dairy farmers, streamline consultations, manage patient records, and improve herd health. From teleconsultations to on-farm visits, iHerd gives you the tools to provide faster, smarter, and more efficient livestock care.",
  },
  {
    role: 'For Sellers',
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
  const [activeIot, setActiveIot] = useState(IOT_TABS[0].id);
  const currentIot = IOT_TABS.find((t) => t.id === activeIot) || IOT_TABS[0];

  return (
    <div className="bg-white font-[var(--font-corp)] text-[#141816]">
      <ScrollProgress />
      <BackToTop />
      {/* 1. DEDICATED FULL-FRAME DEEP FOREST HERO */}
      <section className="flex items-center overflow-hidden bg-[#0B281E] py-10 text-white lg:min-h-[min(calc(100vh-80px),700px)] lg:py-12">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p
                className="reveal-load text-[12px] font-semibold uppercase tracking-[0.08em] text-[#9ED4BC]"
                style={{ '--reveal-delay': '120ms' }}
              >
                Technology &amp; Research
              </p>
              <h1
                className="reveal-load mt-2 max-w-2xl text-3xl font-semibold leading-[1.1] tracking-[-0.015em] text-white [text-wrap:balance] sm:text-4xl lg:text-[2.75rem]"
                style={{ fontFamily: 'var(--font-editorial)', '--reveal-delay': '340ms' }}
              >
                Non-invasive veterinary science built for the farm gate.
              </h1>
              <p
                className="reveal-load mt-3 max-w-xl text-[15.5px] leading-[1.6] text-[#D2DDD7]"
                style={{ '--reveal-delay': '560ms' }}
              >
                Chimertech translates laboratory-grade diagnostics and botanical science into rugged,
                zero-consumable tools designed for everyday dairy operations.
              </p>

              <div
                className="reveal-load mt-5 flex flex-wrap items-center gap-3"
                style={{ '--reveal-delay': '780ms' }}
              >
                <Link
                  to="/products/quadmastest"
                  className="btn-sheen-dark group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B281E] transition hover:bg-[#EAF1EC] active:scale-[0.97]"
                >
                  Explore Quadmastest
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#iot-showcase"
                  className="group inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 active:scale-[0.97]"
                >
                  IoT &amp; iHerd Platform
                  <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </div>

              <div
                className="reveal-load mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 sm:grid-cols-4"
                style={{ '--reveal-delay': '980ms' }}
              >
                {HERO_FACTS.map((f) => (
                  <div key={f.label} className="transition-transform duration-200 hover:-translate-y-0.5">
                    <p
                      className="text-xl font-semibold text-white sm:text-2xl"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {f.text ? (
                        f.text
                      ) : (
                        <CountUp
                          end={f.end}
                          decimals={f.decimals || 0}
                          separator={Boolean(f.separator)}
                          suffix={f.suffix || ''}
                          duration={1150}
                        />
                      )}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#B9CAC1]">{f.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Pure-White Stage with Official Cutout — Zero Box Seams or Cropped Edges */}
            <div className="reveal-load lg:col-span-5" style={{ '--reveal-delay': '460ms' }}>
              <div className="group overflow-hidden rounded-3xl bg-white shadow-2xl transition-shadow duration-500 hover:shadow-[0_28px_60px_rgba(0,0,0,0.32)]">
                <div className="flex h-[300px] w-full items-center justify-center bg-white p-6 sm:h-[360px] lg:h-[380px]">
                  <img
                    src="/images/technology/quadmastest-cutout.webp"
                    alt="Chimertech Quadmastest reagent-free mastitis detection device"
                    className="hero-float max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#E8ECE8] bg-[#F8F9F8] px-6 py-3.5 text-[13px] text-[#141816]">
                  <span className="flex items-center gap-2 font-semibold">
                    <span
                      className="pulse-dot h-2 w-2 rounded-full bg-emerald-600 text-emerald-500"
                      aria-hidden="true"
                    />
                    Quadmastest
                  </span>
                  <span className="text-[#525A55]">Reagent-free · 10-sec readout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCIENTIFIC & TECHNOLOGICAL FOCUS — Dedicated Large-Type Statement Frame */}
      <section className="flex items-center border-b border-[#E3E7E3] bg-white py-12 lg:min-h-[min(calc(100vh-80px),520px)] lg:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#DCE3DD] bg-[#F4F7F4] p-7 pl-9 sm:p-9 sm:pl-11 lg:p-11 lg:pl-14">
              <span
                aria-hidden="true"
                className="bar-draw absolute inset-y-0 left-0 w-2 bg-[#0B281E]"
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[#D9E2DB] pb-4">
                <h2
                  className="text-2xl font-semibold tracking-[-0.015em] text-[#0B281E] sm:text-3xl lg:text-[2.15rem]"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Our Focus
                </h2>
                <span aria-hidden="true" className="text-[#9AB0A3]">
                  ·
                </span>
                <p className="text-[13.5px] font-medium tracking-wide text-[#14533C]">
                  Science &amp; Sustainability
                </p>
              </div>
              <p className="mt-5 w-full text-[17px] font-normal leading-[1.68] text-[#1D2B24] sm:text-[19px] lg:text-[20.5px]">
                Chimertech Private Limited focuses on scientific and technological concepts to
                create sustainable and eco-friendly practices in the field of animal husbandry,
                veterinary science, bioelectronics, biotechnology, and healthcare—developing rapid,
                point-of-care, and non-invasive theragnostic technologies catering to healthcare
                providers and farmers with precision and cost-efficiency.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. MASTITIS MANAGEMENT STEPPED TRIAD — Self-Contained Frame, Subtitle Underneath */}
      <section className="flex items-center bg-white py-10 lg:min-h-[min(calc(100vh-80px),690px)] lg:py-12">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Reveal className="border-b border-[#E3E7E3] pb-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
              01 · Mastitis Management
            </p>
            <h2
              className="mt-1.5 text-3xl font-semibold leading-[1.15] text-[#141816] [text-wrap:balance] sm:text-[2.1rem]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              One stop solution for mastitis management
            </h2>
            <p className="mt-2 max-w-4xl text-[15px] leading-relaxed text-[#4E5651]">
              Prevention, detection, and recovery protocols designed to work together across the
              dairy herd.
            </p>
          </Reveal>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {MASTITIS_SOLUTIONS.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 80} className="h-full">
                <article className="card-accent-top group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD0C6] hover:shadow-[0_14px_34px_rgba(11,40,30,0.09)]">
                  <Link
                    to={`/products/${item.slug}`}
                    className="flex h-56 w-full items-center justify-center overflow-hidden border-b border-[#EDF0ED] bg-white p-5 sm:h-60"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="max-h-full max-w-full rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#14533C]">
                      {item.step} · {item.stage}
                    </p>
                    <h3
                      className="mt-1 text-xl font-semibold text-[#141816] sm:text-2xl"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {item.name}
                    </h3>
                    <p className="mb-4 mt-1.5 text-[14px] leading-relaxed text-[#4E5651]">
                      {item.description}
                    </p>
                    <Link
                      to={`/products/${item.slug}`}
                      className="mt-auto inline-flex items-center gap-1.5 border-t border-[#EDF0ED] pt-3.5 text-[13.5px] font-semibold text-[#14533C] hover:text-[#0B281E]"
                    >
                      View product
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DARK INTERACTIVE CHIMERTECH IoT'S SHOWCASE — Dedicated Frame */}
      <section
        id="iot-showcase"
        className="flex scroll-mt-[80px] items-center bg-[#0D1E18] py-10 text-white lg:min-h-[min(calc(100vh-80px),690px)] lg:py-12"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#9ED4BC]">
                02 · Chimertech IoT’s
              </p>
              <h2
                className="mt-1 text-2xl font-semibold leading-[1.15] text-white [text-wrap:balance] sm:text-3xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                One connected IoT ecosystem for smarter dairy farming
              </h2>
            </div>

            {/* Interactive Switcher Tabs */}
            <div
              className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1"
              role="tablist"
              aria-label="Chimertech IoT systems"
            >
              {IOT_TABS.map((tab) => {
                const selected = tab.id === activeIot;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIot(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-all ${
                      selected
                        ? 'bg-white text-[#0B281E] shadow-sm'
                        : 'text-[#C6D5CD] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Active Interactive Stage (staggered directional slide on tab change) */}
          <div
            key={currentIot.id}
            className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Visual Stage */}
              <div className="iot-panel-media lg:col-span-6">
                {currentIot.mode === 'phones' ? (
                  <div className="grid grid-cols-2 items-center gap-4 rounded-2xl bg-white p-5 sm:p-6">
                    <figure className="flex flex-col items-center">
                      <img
                        src="/images/technology/iherd-quarter-map.webp"
                        alt="QuadMastest iQ quarter analysis map screen in iHerd app"
                        className="h-60 w-full object-contain drop-shadow-md sm:h-64"
                      />
                      <figcaption className="mt-2 text-[12px] font-semibold text-[#2E3431]">
                        Quarter Analysis Map
                      </figcaption>
                    </figure>
                    <figure className="flex flex-col items-center">
                      <img
                        src="/images/technology/iherd-inline-history.webp"
                        alt="iHerd inline QMT mastitis test history screen"
                        className="h-60 w-full object-contain drop-shadow-md sm:h-64"
                      />
                      <figcaption className="mt-2 text-[12px] font-semibold text-[#2E3431]">
                        Inline Test History
                      </figcaption>
                    </figure>
                  </div>
                ) : (
                  <div className="mx-auto flex h-[320px] w-full items-center justify-center rounded-2xl bg-white p-5 sm:h-[340px]">
                    <img
                      src={currentIot.image}
                      alt={currentIot.alt}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Copy Panel */}
              <div className="iot-panel-copy space-y-4 lg:col-span-6">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#9ED4BC]">
                  {currentIot.eyebrow}
                </p>
                <h3
                  className="text-2xl font-semibold leading-[1.18] text-white [text-wrap:balance] sm:text-[1.75rem]"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  {currentIot.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#D2DDD7]">
                  {currentIot.description}
                </p>

                {currentIot.mode === 'phones' && (
                  <>
                    <p className="text-[12px] font-semibold tracking-wide text-[#9ED4BC]">
                      {currentIot.quarters}
                    </p>
                    <dl className="divide-y divide-white/10 border-y border-white/10">
                      {MASTITIS_STATUS_LEVELS.map((lvl) => (
                        <div
                          key={lvl.status}
                          className="-mx-2 flex items-start gap-3 rounded-lg px-2 py-2.5 text-[13px] transition-all duration-200 hover:translate-x-1 hover:bg-white/[0.05]"
                        >
                          <dt className="flex w-24 shrink-0 items-center gap-2 font-semibold text-white">
                            <span className={`pulse-dot h-2 w-2 rounded-full ${lvl.dot}`} />
                            {lvl.status}
                          </dt>
                          <dd className="text-[#C6D5CD]">{lvl.description}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}

                <div className="pt-1">
                  <Link
                    to={currentIot.ctaTo}
                    className="btn-sheen-dark group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B281E] transition hover:bg-[#EAF1EC] active:scale-[0.97]"
                  >
                    {currentIot.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. iHERD MOBILE APP — CLEAN BENTO SHOWCASE */}
      <section id="iherd-app" className="scroll-mt-[80px] bg-[#F6F7F4] py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1380px] space-y-10 px-4 sm:px-6 lg:px-8">
          {/* Top Wide Spotlight Card */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white shadow-sm">
              <div className="grid items-center lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <img
                    src="/images/technology/iherd-hero.webp"
                    alt="Dairy farmer using the official iHerd mobile app"
                    loading="lazy"
                    className="aspect-[16/9] h-full w-full object-cover object-right"
                  />
                </div>
                <div className="space-y-4 p-6 sm:p-8 lg:col-span-5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                    03 · iHerd Mobile App
                  </p>
                  <h2
                    className="text-2xl font-semibold leading-[1.15] text-[#141816] [text-wrap:balance] sm:text-3xl"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    iHerd: Kisan Dost, Herd Partner
                  </h2>
                  <p className="text-[14.5px] leading-[1.62] text-[#3F4642]">
                    Developed by Chimertech Private Limited, iHerd is an integrated digital platform
                    connecting dairy farmers to trained Paravets, certified Veterinarians, and
                    authorized sellers for Disease Management, Disease Diagnosis, Artificial
                    Insemination, and Vaccination support.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href="https://play.google.com/store/apps/details?id=com.chimertech.iherd&hl=en_IN"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-sheen inline-flex items-center gap-2 rounded-lg bg-[#0B281E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#14533C] active:scale-[0.97]"
                    >
                      Get on Google Play
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <Link
                      to="/contact?type=demo&subject=iHerd+App"
                      className="inline-flex items-center rounded-lg border border-[#CDD4CF] bg-white px-5 py-2.5 text-sm font-medium text-[#141816] transition hover:border-[#636A66]"
                    >
                      Onboarding
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Body Condition Score (BCS) Full-Width Landscape Bento Card */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white">
              <div className="grid items-center lg:grid-cols-12">
                <div className="order-2 space-y-3 p-6 sm:p-8 lg:order-1 lg:col-span-5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                    Digital Assessment
                  </p>
                  <h3
                    className="text-2xl font-semibold text-[#141816]"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    Body Condition Score (BCS)
                  </h3>
                  <p className="text-[14.5px] leading-[1.62] text-[#3F4642]">
                    Digitally assess, record, and monitor the Body Condition Score (BCS) of every
                    animal. Make smarter feeding, breeding, and health management decisions with
                    real-time insights and historical performance tracking.
                  </p>
                </div>
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <img
                    src="/images/technology/iherd-bcs.webp"
                    alt="iHerd Body Condition Score (BCS) mobile monitoring screen"
                    loading="lazy"
                    className="aspect-[3/2] h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3 Equal Square 1:1 Role Posters */}
          <div className="grid gap-5 md:grid-cols-3">
            {IHERD_POSTERS.map((mod, idx) => (
              <Reveal key={mod.title} delay={idx * 80} className="h-full">
                <article className="card-accent-top group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD0C6] hover:shadow-[0_14px_34px_rgba(11,40,30,0.09)]">
                  <div className="aspect-square w-full overflow-hidden bg-white">
                    <img
                      src={mod.image}
                      alt={mod.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                      {mod.role}
                    </p>
                    <h3
                      className="mt-1 text-[16.5px] font-semibold leading-snug text-[#141816]"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4E5651]">
                      {mod.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 4 App Screens Inside Realistic Phone Frames (All 4 fit neatly in 1 frame) */}
          <div className="rounded-2xl border border-[#E3E7E3] bg-white p-6 sm:p-8">
            <Reveal>
              <div className="flex flex-col justify-between gap-2 border-b border-[#ECEFEC] pb-4 sm:flex-row sm:items-end">
                <h3
                  className="text-xl font-semibold text-[#141816] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Inside the iHerd App
                </h3>
                <a
                  href="https://play.google.com/store/apps/details?id=com.chimertech.iherd&hl=en_IN"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#14533C] hover:underline"
                >
                  Open on Google Play
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
            <div className="mt-6 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
              {IHERD_SCREENSHOTS.map((shot, idx) => (
                <Reveal key={shot.label} delay={idx * 70}>
                  <figure className="group flex flex-col items-center">
                    <div className="w-full max-w-[185px] overflow-hidden rounded-[1.4rem] bg-[#141816] p-[5px] shadow-[0_12px_26px_rgba(11,40,30,0.14)] transition-transform duration-300 group-hover:-translate-y-1">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="aspect-[9/20] w-full rounded-[1.1rem] bg-white object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[12.5px] font-semibold text-[#2E3431]">
                      {shot.label}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SWISS STICKY-HEADING LAYOUT — CORE INNOVATIONS & WORKFLOW */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1380px] space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                  04 · Core Innovations
                </p>
                <h2
                  className="mt-1.5 text-2xl font-semibold leading-[1.15] text-[#141816] [text-wrap:balance] sm:text-3xl"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Four pillars behind Chimertech’s diagnostic precision
                </h2>
              </div>
            </Reveal>

            <div className="divide-y divide-[#E3E7E3] border-y border-[#E3E7E3] lg:col-span-8">
              {TECH_PILLARS.map((item, idx) => (
                <Reveal key={item.num} delay={idx * 65}>
                  <div className="-mx-3 grid gap-3 rounded-xl px-3 py-5 transition-colors duration-200 hover:bg-[#F5F8F5] sm:grid-cols-12 group">
                    <span className="text-[12.5px] font-bold text-[#14533C] transition-transform duration-200 group-hover:translate-x-1 sm:col-span-2">
                      {item.num}
                    </span>
                    <div className="transition-transform duration-200 group-hover:translate-x-0.5 sm:col-span-10">
                      <h3
                        className="text-lg font-semibold text-[#141816] sm:text-xl"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#3F4642]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#14533C]">
                Field Workflow
              </p>
              <h2
                className="mt-1.5 max-w-2xl text-2xl font-semibold text-[#141816] [text-wrap:balance]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                From farm-gate screening to actionable herd intelligence
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 70} className="h-full">
                  <div className="card-accent-top group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E7E3] bg-[#F8F9F8] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD0C6] hover:bg-white hover:shadow-[0_12px_28px_rgba(11,40,30,0.08)]">
                    <span
                      className="text-xl font-semibold text-[#14533C]/45 transition-colors duration-200 group-hover:text-[#14533C]"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-[16px] font-semibold text-[#141816]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4E5651]">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. AMR STEWARDSHIP CLOSING CARD */}
      <section className="pb-12">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0B281E] p-7 text-white sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#9ED4BC]">
                Antimicrobial Stewardship
              </p>
              <h2
                className="mt-2 text-2xl font-semibold leading-[1.15] [text-wrap:balance] sm:text-3xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Fighting antimicrobial resistance (AMR) in dairy.
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.62] text-[#D2DDD7]">
                Subclinical mastitis often goes undetected until it becomes severe, triggering heavy
                antibiotic treatments and milk rejection. Early reagent-free screening empowers
                farmers to intervene sooner with herbal and hygiene protocols—protecting consumers,
                cattle, and farm income.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/products/quadmastest"
                className="btn-sheen-dark inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B281E] transition hover:bg-[#EAF1EC] active:scale-[0.97]"
              >
                Explore Quadmastest
              </Link>
              <Link
                to="/contact?type=research"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 active:scale-[0.97]"
              >
                R&amp;D Collaboration
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
