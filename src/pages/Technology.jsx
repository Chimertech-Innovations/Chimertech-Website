import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Cpu,
  ExternalLink,
  FlaskConical,
  Leaf,
  Microscope,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Stethoscope,
  Store,
  Wifi,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

// Technology Page
// Owner: Tarakesh (Product and technology presentation)
// Includes all verified Chimertech technologies and official images from chimertech.com:
//   - Core R&D Pillars & 4-Step Field Workflow (starter repo)
//   - One Stop Solution For Mastitis Management: Fine Kine / Quadmastest / Mastoveda (chimertech.com/home)
//   - Chimertech IoT's: QuadMastest iQ, Inline Mastitis Detection, AI Inline Milk Analysis (chimertech.com/chimertechiotchimertech)
//   - iHerd Mobile App, Feature Posters & Screenshots (chimertech.com/iherdchimertech)

const TECH_PILLARS = [
  {
    icon: Microscope,
    badge: '01',
    title: 'Reagent-Free Mastitis Sensing',
    description:
      'Quadmastest evaluates milk samples without chemical reagents or consumables, detecting subclinical mastitis at ~200,000 somatic cells/mL in roughly 10 seconds with ~98.6% accuracy.',
  },
  {
    icon: Leaf,
    badge: '02',
    title: 'Antibiotic-Free Theragnostics & AMR Control',
    description:
      'By identifying subclinical inflammation early and pairing diagnostics with polyherbal formulations like Mastoveda, Chimertech helps eliminate indiscriminate antibiotic misuse.',
  },
  {
    icon: Activity,
    badge: '03',
    title: 'Quarter-Specific Udder Profiling',
    description:
      'Instead of pooling milk across all four teats, quarter-by-quarter measurement isolates the exact affected quarter—enabling targeted care while preserving healthy milk yield.',
  },
  {
    icon: Cpu,
    badge: '04',
    title: 'Connected Field-to-Cloud Intelligence',
    description:
      'Diagnostic data from Quadmastest Pro and PashuPartner field visits sync seamlessly with iHerd and PashuX, giving farms and milk unions longitudinal herd health visibility.',
  },
];

// Official Chimertech Mastitis Management Solutions (chimertech.com/home)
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

// Official Chimertech IoT Ecosystem with official images (chimertech.com/chimertechiotchimertech)
const IOT_SOLUTIONS = [
  {
    icon: Smartphone,
    title: 'QuadMastest iQ & iHerd Sync',
    image: '/images/technology/quadmastest-cutout.webp',
    alt: 'Chimertech Quadmastest handheld mastitis detector',
    description:
      "Smart quarter-wise mastitis testing connected directly to every animal's iHerd profile.",
  },
  {
    icon: Wifi,
    title: 'Inline Mastitis Detection, Every Milking',
    image: '/images/technology/inline-iq-cluster.webp',
    alt: 'Chimertech inline iQ mastitis detection milking cluster',
    description:
      'Automatic mastitis monitoring during milking with real-time animal-wise alerts.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Inline Milk Analysis',
    image: '/images/technology/ai-inline-milk-analysis.webp',
    alt: 'Chimertech AI-powered inline milk analysis milking system with dashboard',
    description:
      'AI-powered inline milk analysis for instant quality, composition and health insights.',
  },
];

// Official QuadMastest iQ Status Classifications (chimertech.com/chimertechiotchimertech)
const MASTITIS_STATUS_LEVELS = [
  {
    status: 'Normal',
    dot: 'bg-emerald-400',
    ring: 'border-emerald-400/30 bg-emerald-400/10',
    titleColor: 'text-emerald-300',
    line1: 'Healthy udder with no signs of mastitis.',
    line2: 'Continue routine milking and regular monitoring.',
  },
  {
    status: 'Subclinical',
    dot: 'bg-amber-400',
    ring: 'border-amber-400/30 bg-amber-400/10',
    titleColor: 'text-amber-300',
    line1: 'Early-stage mastitis with no visible symptoms.',
    line2: 'Detect early to prevent milk loss and disease progression.',
  },
  {
    status: 'Clinical',
    dot: 'bg-rose-400',
    ring: 'border-rose-400/30 bg-rose-400/10',
    titleColor: 'text-rose-300',
    line1: 'Active mastitis requiring immediate attention.',
    line2: 'Visible symptoms are present and prompt treatment is recommended.',
  },
];

// Official iHerd Platform Modules with official posters (chimertech.com/iherdchimertech)
const IHERD_MODULES = [
  {
    icon: Smartphone,
    title: 'Everything Your Dairy Farm Needs, All in One App',
    image: '/images/technology/iherd-farmer-app.webp',
    alt: 'iHerd Farmer App poster — Smarter Farming Starts Here',
    description:
      'iHerd empowers dairy farmers with intelligent digital tools to simplify everyday farm operations. From managing individual cattle records to booking veterinarians, tracking vaccinations, monitoring breeding, and accessing trusted marketplaces, everything you need is available in one seamless platform.',
  },
  {
    icon: Stethoscope,
    title: 'Deliver Better Care. Anytime. Anywhere.',
    image: '/images/technology/iherd-vet-app.webp',
    alt: 'iHerd Veterinarian App poster — Expert Care for Every Animal',
    description:
      "Empower your veterinary practice with iHerd's intelligent platform designed to connect you with dairy farmers, streamline consultations, manage patient records, and improve herd health. From teleconsultations to on-farm visits, iHerd gives you the tools to provide faster, smarter, and more efficient livestock care.",
  },
  {
    icon: Activity,
    title: 'Body Condition Score (BCS)',
    image: '/images/technology/iherd-bcs.webp',
    alt: 'iHerd Body Condition Score (BCS) mobile monitoring screen',
    description:
      'Digitally assess, record, and monitor the Body Condition Score (BCS) of every animal. Make smarter feeding, breeding, and health management decisions with real-time insights and historical performance tracking.',
  },
  {
    icon: Store,
    title: 'Grow Your Livestock Business with iHerd',
    image: '/images/technology/iherd-seller-app.webp',
    alt: 'iHerd Seller App poster — Grow Your Business Serve Farmers Better',
    description:
      'Expand your reach, connect with dairy farmers across India, and manage your livestock business through one intelligent digital marketplace. iHerd helps authorized sellers showcase products, receive orders, manage cattle listings, and grow their business with ease.',
  },
];

// Official iHerd Mobile App Screenshots (chimertech.com/iherdchimertech)
const IHERD_SCREENSHOTS = [
  {
    src: '/images/technology/iherd-roles.webp',
    label: 'Choose Your Role',
    alt: 'iHerd role selection screen: Farmer, Veterinarians & Paravet, Seller',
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
    <div>
      {/* 1. PAGE HERO */}
      <section className="relative overflow-hidden bg-brand-950 py-16 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.22),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.16),transparent_45%)]" />
        <div className="container-page relative">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-block rounded-full bg-emerald-400/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Deep-Tech R&amp;D &amp; IoT
              </span>
              <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                Non-Invasive Veterinary Science Built for the Farm Gate
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Chimertech translates laboratory-grade diagnostics and botanical science into rugged,
                zero-consumable tools designed for everyday dairy operations.
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  to="/products/quadmastest"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
                >
                  <FlaskConical className="h-4 w-4" />
                  Explore Quadmastest
                </Link>
                <a
                  href="#iherd-app"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Smartphone className="h-4 w-4 text-emerald-300" />
                  iHerd Mobile App
                </a>
                <a
                  href="#iot-ecosystem"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Chimertech IoT's
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white p-5 shadow-2xl">
                <img
                  src="/images/products/quadmastest-pro.webp"
                  alt="Chimertech Quadmastest Pro with portable wireless thermal printer"
                  className="aspect-[4/3] w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCIENTIFIC FOCUS OVERVIEW (chimertech.com/home) */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="container-page">
          <div className="rounded-3xl border border-brand-200/70 bg-brand-50/50 p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-800">
              Scientific &amp; Technological Focus
            </p>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Chimertech Private Limited focuses on scientific and technological concepts to create
              sustainable and eco-friendly practices in the field of animal husbandry, veterinary
              science, bioelectronics, biotechnology, and healthcare. Chimertech Private Limited is
              keen on developing rapid, point-of-care, and non-invasive theragnostic technologies
              catering to the needs of healthcare providers and farmers with precision and
              cost-efficiency as the prime objectives.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE TECHNOLOGY PILLARS */}
      <section className="section-pad">
        <div className="container-page">
          <SectionHeader
            eyebrow="Core Innovations"
            title="Four Pillars Behind Chimertech’s Diagnostic Precision"
            description="Engineered to solve hidden subclinical mastitis losses and modernize herd healthcare without adding operational complexity."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TECH_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-600/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-900 text-emerald-300 shadow-sm transition-transform group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-brand-700/25">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ONE STOP SOLUTION FOR MASTITIS MANAGEMENT (chimertech.com/home) */}
      <section className="section-pad border-y border-slate-200 bg-white">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Mastitis Management"
            title="One Stop Solution For Mastitis Management"
            description="Prevention, detection, and treatment working together across the dairy herd."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {MASTITIS_SOLUTIONS.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAF8] transition hover:border-brand-600/50 hover:bg-white hover:shadow-md"
              >
                <div className="relative flex h-64 w-full items-center justify-center overflow-hidden border-b border-slate-100 bg-white p-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-900">
                    {item.stage}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-brand-900">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-800">
                    View Product Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CHIMERTECH IoT ECOSYSTEM & QUADMASTEST iQ (chimertech.com/chimertechiotchimertech) */}
      <section id="iot-ecosystem" className="section-pad scroll-mt-20 bg-brand-950 text-white">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="Chimertech IoT's"
            title="One Connected IoT Ecosystem for Smarter Dairy Farming"
            description="Chimertech IoT products deliver smart, connected solutions for dairy and livestock management, enabling real-time animal health monitoring, mastitis detection, automated data capture, and farm analytics for better productivity and decision-making."
          />

          {/* 3 Official IoT Hardware Cards with Official Cutout Images */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {IOT_SOLUTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5"
                >
                  <div className="flex h-64 w-full items-center justify-center bg-white p-5">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="flex-1 p-7">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* QuadMastest iQ Mobile Integration + Official Mobile Screen Mockups */}
          <div className="mt-10 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <span className="inline-block rounded-full bg-emerald-400/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                  QuadMastest iQ
                </span>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Smart Mastitis Detection. Connected to Your Mobile
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Connect QuadMastest iQ directly with the iHerd app to monitor udder health in real
                  time. View quarter-wise electrical conductivity (EC), temperature, mastitis
                  status, and complete test history instantly from your smartphone—whether you’re on
                  the farm or anywhere else.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-emerald-200">
                  {['Front Left', 'Front Right', 'Back Left', 'Back Right'].map((q) => (
                    <span
                      key={q}
                      className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1"
                    >
                      {q}
                    </span>
                  ))}
                </div>

                <div className="grid gap-3 pt-2 sm:grid-cols-3">
                  {MASTITIS_STATUS_LEVELS.map((lvl) => (
                    <div key={lvl.status} className={`rounded-2xl border p-4 ${lvl.ring}`}>
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${lvl.dot}`} />
                        <h4 className={`font-display text-sm font-bold ${lvl.titleColor}`}>
                          {lvl.status}
                        </h4>
                      </div>
                      <p className="mt-2 text-[11px] leading-relaxed text-white">{lvl.line1}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-300">{lvl.line2}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official QuadMastest iQ & Inline QMT Mobile Screens */}
              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <div className="flex flex-col items-center rounded-2xl bg-white p-3 shadow-lg">
                  <img
                    src="/images/technology/iherd-quarter-map.webp"
                    alt="QuadMastest iQ quarter analysis map screen in iHerd app"
                    loading="lazy"
                    className="h-80 w-full object-contain"
                  />
                  <span className="mt-2 text-xs font-bold text-slate-800">Quarter Analysis Map</span>
                </div>
                <div className="flex flex-col items-center rounded-2xl bg-white p-3 shadow-lg">
                  <img
                    src="/images/technology/iherd-inline-history.webp"
                    alt="iHerd inline QMT mastitis test history screen"
                    loading="lazy"
                    className="h-80 w-full object-contain"
                  />
                  <span className="mt-2 text-xs font-bold text-slate-800">Inline Test History</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. iHERD APP & DIGITAL PLATFORM (chimertech.com/iherdchimertech) */}
      <section id="iherd-app" className="section-pad scroll-mt-20">
        <div className="container-page">
          {/* Prominent iHerd Mobile App Download Card with Official Banner Image */}
          <div className="mb-14 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 to-brand-950 text-white shadow-lg">
            <div className="grid items-center lg:grid-cols-12">
              <div className="space-y-4 p-8 sm:p-12 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <Smartphone className="h-3.5 w-3.5" />
                  Official Mobile App
                </div>
                <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                  iHerd: Kisan Dost, Herd Partner
                </h2>
                <p className="text-sm font-semibold text-emerald-200 sm:text-base">
                  Smarter Herd Management. Healthier Cattle. Better Farming.
                </p>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Developed by Chimertech Private Limited, iHerd is an integrated digital platform
                  connecting dairy farmers to trained Paravets, certified Veterinarians, and
                  authorized sellers of Chimertech products for Disease Management, Disease
                  Diagnosis, Artificial Insemination, and Vaccination support.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.chimertech.iherd&hl=en_IN"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
                  >
                    <Smartphone className="h-4 w-4" />
                    Get iHerd on Google Play
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    to="/contact?type=demo&subject=iHerd+App"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Request iHerd Onboarding
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="h-full bg-white/5 lg:col-span-6">
                <img
                  src="/images/technology/iherd-hero.webp"
                  alt="Indian dairy farmer using the official iHerd mobile app"
                  className="h-full max-h-[420px] w-full object-cover object-right"
                />
              </div>
            </div>
          </div>

          <SectionHeader
            eyebrow="iHerd Features"
            title="One Platform. Complete Dairy Farm Management."
            description="Manage animal health, vaccination, breeding, veterinary support, farm records, products and cattle trading from one simple platform."
          />

          {/* 4 Official iHerd Feature Cards with Official Graphics */}
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {IHERD_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.title}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-brand-600/50 hover:shadow-md"
                >
                  <div className="flex h-80 w-full items-center justify-center border-b border-slate-100 bg-[#F8FAF8] p-3">
                    <img
                      src={mod.image}
                      alt={mod.alt}
                      loading="lazy"
                      className="max-h-full max-w-full rounded-xl object-contain"
                    />
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900">{mod.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{mod.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Official iHerd App Screenshots Gallery */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Inside the iHerd App
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Screenshots from the official iHerd platform on chimertech.com.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {IHERD_SCREENSHOTS.map((shot) => (
                <div
                  key={shot.label}
                  className="flex flex-col items-center rounded-3xl border border-slate-200 bg-white p-3 shadow-sm"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="h-80 w-full rounded-2xl object-contain"
                  />
                  <p className="mt-3 pb-1 font-display text-sm font-bold text-slate-800">
                    {shot.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS — FIELD WORKFLOW */}
      <section className="section-pad border-y border-slate-200 bg-white">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Field Workflow"
            title="From Farm-Gate Screening to Actionable Herd Intelligence"
            description="A simple four-step workflow usable by farmers, para-vets, and dairy collection centers."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-3xl border border-slate-200 bg-[#F8FAF8] p-7 transition hover:border-brand-600/50 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-900 font-display text-sm font-extrabold text-emerald-300">
                    {item.step}
                  </span>
                  {idx < WORKFLOW_STEPS.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-brand-700/40 lg:block" />
                  )}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. AMR IMPACT HIGHLIGHT */}
      <section className="section-pad">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 to-brand-950 p-8 text-white shadow-lg sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                  <ShieldAlert className="h-4 w-4" />
                  Antimicrobial Stewardship
                </div>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Fighting Antimicrobial Resistance (AMR) in the Dairy Supply Chain
                </h2>
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                  Subclinical mastitis often goes undetected until it becomes severe, triggering
                  heavy antibiotic treatments and milk rejection. Early reagent-free screening
                  empowers farmers to intervene sooner with herbal and hygiene protocols—protecting
                  consumers, cattle, and farm income.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4">
                <Link
                  to="/products/quadmastest"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
                >
                  <FlaskConical className="h-4 w-4" />
                  Explore Quadmastest
                </Link>
                <Link
                  to="/contact?type=research"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  R&amp;D Collaboration Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
