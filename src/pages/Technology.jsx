import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import Reveal, { BackToTop, ScrollProgress } from '../components/Reveal';

// Technology Page
// Full-frame AI hero background (Quadmastest card removed), single full-line Our Focus,
// plain white image backgrounds + hover/active zoom everywhere, full-width sliding carousel
// for Working Principle, Quadmastest/Pro & specs moved UNDER Quarter-Wise Data, headings
// placed ABOVE images, Google Play & Onboarding color-change hovers, interactive zoom+green
// hover cards on Farm-Level Benefits, AI background + hover effects on AMR banner.
// Works seamlessly on desktop hover AND mobile tap (active: states).

const HERO_SPECS = [
  { key: 'threshold', target: 200000, duration: 950, label: 'SC/mL threshold', format: (n) => Math.round(n).toLocaleString('en-US') },
  { key: 'time', target: 10, duration: 700, label: 'On-farm result', format: (n) => `~${Math.round(n)} sec` },
  { key: 'accuracy', target: 98.6, duration: 850, label: 'Detection accuracy', format: (n) => `${n.toFixed(1)}%` },
  { key: 'reagents', target: null, duration: 400, label: 'Chemical reagents', finalText: 'None' },
];

function smoothScrollToSection(id, duration = 1100, offset = 128) {
  const target = document.getElementById(id);
  if (!target) return;
  const startY = window.scrollY || window.pageYOffset;
  const targetY = Math.max(0, target.getBoundingClientRect().top + startY - offset);
  const distance = targetY - startY;
  let startTime = null;

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

function SequentialHeroSpecs() {
  const [stepIdx, setStepIdx] = useState(-1);
  const [values, setValues] = useState(() => HERO_SPECS.map(() => 0));

  useEffect(() => {
    let rafId = 0;
    let timeoutId = 0;
    let cancelled = false;

    const runStep = (idx) => {
      if (cancelled || idx >= HERO_SPECS.length) return;
      setStepIdx(idx);
      const spec = HERO_SPECS[idx];

      if (spec.target === null) {
        timeoutId = window.setTimeout(() => {
          if (!cancelled) setStepIdx(HERO_SPECS.length);
        }, spec.duration);
        return;
      }

      const start = performance.now();
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

      const tick = (now) => {
        if (cancelled) return;
        const t = Math.min((now - start) / spec.duration, 1);
        const current = spec.target * easeOutCubic(t);
        setValues((prev) => {
          const next = [...prev];
          next[idx] = current;
          return next;
        });
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          timeoutId = window.setTimeout(() => runStep(idx + 1), 160);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    timeoutId = window.setTimeout(() => runStep(0), 220);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <dl className="mt-7 grid max-w-4xl grid-cols-2 gap-6 border-t border-white/25 pt-5 sm:mt-8 sm:grid-cols-4 sm:gap-8 sm:pt-6">
      {HERO_SPECS.map((s, idx) => {
        const started = stepIdx >= idx;
        const display =
          s.target === null
            ? started
              ? s.finalText
              : '—'
            : started
              ? s.format(values[idx])
              : s.format(0);
        return (
          <div
            key={s.label}
            className={`transition-all duration-500 hover:scale-[1.06] active:scale-[1.03] ${
              started ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-35'
            }`}
          >
            <dd
              className="text-3xl font-extrabold tracking-[-0.02em] text-white tabular-nums"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              {display}
            </dd>
            <dt className="mt-1 text-[13.5px] text-[#C8DDD3]">{s.label}</dt>
          </div>
        );
      })}
    </dl>
  );
}

const SECTION_NAV = [
  { label: 'Overview', href: '#overview' },
  { label: 'Our Focus', href: '#focus' },
  { label: 'Working Principle', href: '#principle' },
  { label: 'Quarter-Wise Data', href: '#telemetry' },
  { label: 'IoT & AI Systems', href: '#iot-systems' },
  { label: 'iHerd Platform', href: '#iherd' },
  { label: 'Farm Impact', href: '#impact' },
];

const MASTITIS_CONTINUUM = [
  {
    step: '01',
    stage: 'Prevention',
    name: 'FINE KINE',
    slug: 'fine-kine',
    image: '/images/products/finekine.webp',
    group: 'Udder Hygiene & Teat Sealants',
    description: 'Fine-Kine is a teat sealant for post-milking udder hygiene.',
    about:
      'Fine-Kine is a post-milking teat sealant designed to prevent bacterial growth and mastitis infection while supporting udder protection for up to 18 hours with no harmful chemicals or ingredients.',
    highlights: [
      'Prevents bacterial growth and mastitis infection',
      'Reduces milk loss by 50 to 80%',
      'No harmful chemicals or ingredients',
      'Fast drying with up to 18 hours protection',
    ],
  },
  {
    step: '02',
    stage: 'Detection',
    name: 'QUADMASTEST',
    slug: 'quadmastest',
    image: '/images/technology/quadmastest-cutout.webp',
    group: 'Mastitis Detection Devices',
    description: 'Quadmastest is a reagent free Subclinical mastitis detection device.',
    about:
      'Detects subclinical mastitis at a very early stage (200,000 SC/mL) with immediate on-farm results within 10 seconds—requiring zero reagents, consumables, or recurring hidden costs.',
    highlights: [
      'Early detection at 200,000 SC/mL',
      'Immediate results within 10 seconds',
      'No recurring cost or consumables',
      '98.6% detection accuracy',
    ],
  },
  {
    step: '03',
    stage: 'Treatment',
    name: 'MASTOVEDA',
    slug: 'mastoveda',
    image: '/images/products/mastoveda.webp',
    group: 'Herbal Mastitis Care',
    description:
      'Mastoveda is a Polyherbal anti-inflammatory formulation for faster recovery in Mastitis in cattle.',
    about:
      'Polyherbal anti-inflammatory formulation exerting antibacterial, anti-inflammatory, and analgesic properties with quick transdermal absorption—without contaminating the milk.',
    highlights: [
      'Reduces pain and inflammation',
      'Quick transdermal absorption & onset',
      'Does not contaminate the milk',
      'Cures subclinical mastitis in 36 hrs',
    ],
  },
];

const CONTINUUM_THEME = {
  panel: 'from-[#041A12] via-[#062319] to-[#0B4F3A]',
  accentText: 'text-white',
  pillActive: 'border border-white/75 bg-[#0B4F3A] text-white',
  bar: 'bg-white',
  badgeBg: 'bg-[#0B4F3A] text-white',
  glow: 'bg-[#9EE2C3]/15',
};

function MastitisContinuumCard({ item, index }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const theme = CONTINUUM_THEME;
  const reverseDesktop = index % 2 === 1;
  const slides = [
    { id: 'overview', label: 'Overview' },
    { id: 'about', label: 'About' },
    { id: 'highlights', label: 'Key Highlights' },
  ];
  const totalSlides = slides.length;
  const goPrev = () => setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % totalSlides);

  return (
    <Reveal delay={Math.min(index * 80, 240)}>
      <article className="group grid w-full items-stretch overflow-hidden rounded-2xl border border-[#C8DAD1] bg-white shadow-[0_14px_38px_rgba(6,33,24,0.12)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#0B4F3A]/60 hover:shadow-[0_24px_56px_rgba(6,33,24,0.22)] md:grid-cols-12">
        {/* Left/Right Alternating: Pure crisp white image panel (bigger product photo, same box size) */}
        <Link
          to={`/products/${item.slug}`}
          className={`relative flex h-64 w-full items-center justify-center overflow-hidden bg-white p-3 sm:p-4 md:col-span-5 md:h-auto md:min-h-[330px] ${
            reverseDesktop ? 'md:order-2' : 'md:order-1'
          }`}
        >
          <span
            className={`absolute left-5 top-5 z-10 rounded-full px-3 py-1 text-[12px] font-extrabold tabular-nums tracking-[0.08em] ${theme.badgeBg}`}
          >
            {item.step} · {item.stage}
          </span>
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="h-[92%] max-h-[325px] w-auto max-w-[92%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] group-active:scale-[1.04]"
          />
        </Link>

        {/* Right/Left Alternating: Distinctive Chimertech multi-slide content panel */}
        <div
          className={`relative flex min-w-0 flex-col justify-between overflow-hidden bg-gradient-to-br ${theme.panel} text-white md:col-span-7 ${
            reverseDesktop ? 'md:order-1' : 'md:order-2'
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl ${theme.glow}`}
          />

          {/* Animated hairline slide progress track */}
          <div aria-hidden="true" className="relative z-10 h-[3px] w-full bg-white/15">
            <div
              className={`h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${theme.bar}`}
              style={{ width: `${((slideIdx + 1) / totalSlides) * 100}%` }}
            />
          </div>

          {/* Slide tabs */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-6 pt-5 pb-3.5 sm:px-9">
            <div className="flex flex-wrap items-center gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.02em] transition-all duration-300 ${
                    slideIdx === idx
                      ? `${theme.pillActive} shadow-sm`
                      : 'bg-white/10 text-white hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <span className={`shrink-0 text-[12px] font-bold tabular-nums ${theme.accentText}`}>
              {slideIdx + 1} / {totalSlides}
            </span>
          </div>

          {/* Smooth horizontal sliding track */}
          <div className="relative z-10 overflow-hidden">
            <div
              className="flex w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${slideIdx * 100}%)` }}
            >
              {/* Slide 1: Overview */}
              <div className="flex min-h-[205px] w-full shrink-0 flex-col justify-center px-5 py-7 sm:min-h-[220px] sm:px-9 sm:py-8">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                  Stage {item.step} · {item.stage} · {item.group}
                </p>
                <Link to={`/products/${item.slug}`} className="mt-2.5 inline-block">
                  <h3
                    className="origin-left break-words text-2xl font-extrabold leading-[1.1] tracking-[-0.02em] text-white transition-transform duration-200 hover:scale-[1.02] sm:text-4xl lg:text-[2.5rem]"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    {item.name}
                  </h3>
                </Link>
                <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.65] text-white">
                  {item.description}
                </p>
              </div>

              {/* Slide 2: About */}
              <div className="flex min-h-[205px] w-full shrink-0 flex-col justify-center px-6 py-7 sm:min-h-[220px] sm:px-9 sm:py-8">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                  About {item.name}
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.72] text-white sm:text-[16.5px]">
                  {item.about}
                </p>
              </div>

              {/* Slide 3: Key Highlights (max 4 official points) */}
              <div className="flex min-h-[205px] w-full shrink-0 flex-col justify-center px-6 py-7 sm:min-h-[220px] sm:px-9 sm:py-8">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                  Official Key Highlights
                </p>
                <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  {item.highlights.map((h) => (
                    <div
                      key={h}
                      className="rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-[14px] font-medium leading-snug text-white"
                    >
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card Footer Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 px-6 py-4 sm:px-9">
            <Link
              to={`/products/${item.slug}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/75 bg-white/15 px-5 py-2.5 text-[14px] font-bold text-white transition-all duration-200 hover:scale-[1.04] hover:border-white hover:bg-[#0B4F3A] active:scale-[0.98]"
            >
              View specifications
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Previous slide for ${item.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition hover:border-white hover:bg-[#0B4F3A] active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={`Next slide for ${item.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition hover:border-white hover:bg-[#0B4F3A] active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

const WORKING_SLIDES = [
  {
    num: '01',
    tag: 'Stage One · Physiology',
    title: 'Physiological Ion Shift',
    text: 'Subclinical inflammation compromises the blood–milk barrier before visible milk clots form, increasing sodium and chloride ion concentration inside the affected udder quarter.',
    highlight: 'Detected silently before clinical clots appear',
  },
  {
    num: '02',
    tag: 'Stage Two · Sensing',
    title: 'Electrical Conductivity & Temperature Sensing',
    text: 'Dual bioelectronic sensors evaluate electrical conductivity (EC) and milk temperature directly from a small sample with zero chemical reagents, liquid buffers, or test strips.',
    highlight: 'Zero recurring consumables required',
  },
  {
    num: '03',
    tag: 'Stage Three · Isolation',
    title: 'Quarter-by-Quarter Comparison',
    text: 'Each quarter—Front Left (FL), Front Right (FR), Back Left (BL), and Back Right (BR)—is assessed independently to isolate infection accurately without discarding healthy milk.',
    highlight: 'FL · FR · BL · BR independent profiling',
  },
  {
    num: '04',
    tag: 'Stage Four · Sync',
    title: 'Field Readout & Cloud Profile Sync',
    text: 'Readings display within roughly 10 seconds (with wireless thermal printing on Quadmastest Pro) and sync directly to individual cattle profiles inside the iHerd mobile app.',
    highlight: '~10 sec readout · iHerd connected',
  },
];

// Official example telemetry readings published on chimertech.com/chimertechiotchimertech
const QUARTER_READINGS = [
  {
    code: 'FL',
    name: 'Front Left',
    ec: '6.8 mS/cm',
    temp: '34.2 °C',
    status: 'Subclinical',
    statusStyle: 'border-amber-300 bg-amber-50 text-amber-900',
    tileBorder: 'border-amber-500',
    tileBar: 'bg-amber-500',
    description:
      'Early-stage mastitis with no visible symptoms. Detect early to prevent milk loss and disease progression.',
    action: 'Flag quarter in iHerd and initiate preventive hygiene and herbal intervention.',
  },
  {
    code: 'FR',
    name: 'Front Right',
    ec: '12.8 mS/cm',
    temp: '34.2 °C',
    status: 'Clinical',
    statusStyle: 'border-red-300 bg-red-50 text-red-900',
    tileBorder: 'border-red-600',
    tileBar: 'bg-red-600',
    description:
      'Active mastitis requiring immediate attention. Visible symptoms are present and prompt treatment is recommended.',
    action:
      'Initiate immediate veterinary consultation via iHerd / PashuPartner and isolate affected yield.',
  },
  {
    code: 'BL',
    name: 'Back Left',
    ec: '3.2 mS/cm',
    temp: '34.2 °C',
    status: 'Normal',
    statusStyle: 'border-[#A7D7C1] bg-[#ECF8F2] text-[#0B4F3A]',
    tileBorder: 'border-[#0B4F3A]',
    tileBar: 'bg-[#0B4F3A]',
    description:
      'Healthy udder with no signs of mastitis. Continue routine milking and regular monitoring.',
    action: 'Continue routine milking and maintain longitudinal baseline records.',
  },
  {
    code: 'BR',
    name: 'Back Right',
    ec: '6.8 mS/cm',
    temp: '34.2 °C',
    status: 'Subclinical',
    statusStyle: 'border-amber-300 bg-amber-50 text-amber-900',
    tileBorder: 'border-amber-500',
    tileBar: 'bg-amber-500',
    description:
      'Early-stage mastitis with no visible symptoms. Detect early to prevent milk loss and disease progression.',
    action: 'Track conductivity across consecutive milkings and apply post-milking teat sealing.',
  },
];

const IOT_TABS = [
  {
    id: 'quadmastest-iq',
    label: 'QuadMastest iQ',
    heading: 'Smart mastitis detection, connected to your mobile.',
    description:
      'Connect QuadMastest iQ directly with the iHerd app to monitor udder health in real time. View quarter-wise electrical conductivity (EC), temperature, mastitis status, and complete test history instantly from your smartphone—whether you’re on the farm or anywhere else.',
    specs: [
      ['Mode', 'Handheld quarter-wise diagnostic'],
      ['Metrics', 'Electrical conductivity (EC) & temperature'],
      ['Output', 'Normal / Subclinical / Clinical classification'],
      ['Connectivity', 'Direct sync to animal profile in iHerd'],
    ],
    ctaLabel: 'View Quadmastest',
    ctaTo: '/products/quadmastest',
    mode: 'phones',
  },
  {
    id: 'inline-detection',
    label: 'Inline Detection',
    heading: 'Inline mastitis detection, every milking.',
    description:
      'Automatic mastitis monitoring during milking with real-time animal-wise alerts, enabling automated data capture and farm analytics for better productivity and decision-making.',
    specs: [
      ['Mode', 'Inline parlor / milking cluster monitoring'],
      ['Alerts', 'Automated animal-wise alerts during milking'],
      ['Data', 'Continuous automated farm analytics'],
      ['Target', 'Commercial dairy farms & parlors'],
    ],
    ctaLabel: 'Enquire about Inline IoT',
    ctaTo: '/contact?type=demo&subject=Inline+Mastitis+Detection',
    image: '/images/technology/inline-iq-cluster.webp',
    alt: 'Chimertech inline iQ mastitis detection milking cluster',
    mode: 'single',
  },
  {
    id: 'ai-milk',
    label: 'AI Milk Analysis',
    heading: 'AI-powered inline milk analysis.',
    description:
      'One connected IoT ecosystem for smarter dairy farming—combining smart quarter-wise mastitis testing connected directly to every animal’s iHerd profile with AI-powered inline milk analysis for instant quality, composition, and health insights.',
    specs: [
      ['Mode', 'AI-powered inline composition & quality analysis'],
      ['Insights', 'Instant quality, composition & health metrics'],
      ['Integration', 'Connected with iHerd & farm dashboard'],
      ['Target', 'Dairy farms, processors & cooperatives'],
    ],
    ctaLabel: 'Request Technical Demo',
    ctaTo: '/contact?type=demo&subject=AI+Inline+Milk+Analysis',
    image: '/images/technology/ai-inline-milk-analysis.webp',
    alt: 'Chimertech AI-powered inline milk analysis system',
    mode: 'single',
  },
];

const PIPELINE = [
  { step: '01', name: 'Sample / Milking', desc: 'Quarter sample or inline parlor flow' },
  { step: '02', name: 'Hardware Sensing', desc: 'Quadmastest / Inline iQ cluster' },
  { step: '03', name: 'PashuX Analytics', desc: 'AI-assisted quality & trend insights' },
  { step: '04', name: 'PashuPartner Sync', desc: 'Field worker & vet coordination' },
  { step: '05', name: 'iHerd Decision', desc: 'Farmer & veterinarian action' },
];

const IHERD_ROLES = [
  {
    id: 'farmers',
    label: 'Farmers',
    title: 'Everything Your Dairy Farm Needs, All in One App',
    image: '/images/technology/iherd-farmer-app.webp',
    alt: 'iHerd Farmer App',
    description:
      'iHerd empowers dairy farmers with intelligent digital tools to simplify everyday farm operations. From managing individual cattle records to booking veterinarians, tracking vaccinations, monitoring breeding, and accessing trusted marketplaces, everything you need is available in one seamless platform.',
  },
  {
    id: 'vets',
    label: 'Veterinarians',
    title: 'Deliver Better Care. Anytime. Anywhere.',
    image: '/images/technology/iherd-vet-app.webp',
    alt: 'iHerd Veterinarian App',
    description:
      "Empower your veterinary practice with iHerd's intelligent platform designed to connect you with dairy farmers, streamline consultations, manage patient records, and improve herd health. From teleconsultations to on-farm visits, iHerd gives you the tools to provide faster, smarter, and more efficient livestock care.",
  },
  {
    id: 'sellers',
    label: 'Sellers',
    title: 'Grow Your Livestock Business with iHerd',
    image: '/images/technology/iherd-seller-app.webp',
    alt: 'iHerd Seller App',
    description:
      'Expand your reach, connect with dairy farmers across India, and manage your livestock business through one intelligent digital marketplace. iHerd helps authorized sellers showcase products, receive orders, manage cattle listings, and grow their business with ease.',
  },
];

const APP_SCREENS = [
  { src: '/images/technology/iherd-roles.webp', label: 'Choose Your Role' },
  { src: '/images/technology/iherd-screen-dashboard.webp', label: 'Farm Dashboard' },
  { src: '/images/technology/iherd-screen-cattle.webp', label: 'Cattle Marketplace' },
  { src: '/images/technology/iherd-screen-products.webp', label: 'Product Marketplace' },
];

const BENEFITS = [
  {
    num: '01',
    title: 'Zero Recurring Consumables',
    text: 'Eliminates liquid reagents, disposable strips, and lab turnaround delays for routine daily herd screening.',
  },
  {
    num: '02',
    title: 'Quarter-Specific Yield Protection',
    text: 'Identifies infection in individual quarters rather than pooled milk, preserving healthy yield and guiding targeted care.',
  },
  {
    num: '03',
    title: 'Antimicrobial Resistance (AMR) Control',
    text: 'Early detection paired with FineKine hygiene and polyherbal Mastoveda reduces indiscriminate antibiotic misuse.',
  },
  {
    num: '04',
    title: 'Connected Longitudinal Records',
    text: 'Links field visits, somatic cell trends, and diagnostics across iHerd, PashuPartner, and PashuX for farms and milk unions.',
  },
];

export default function Technology() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeQuarter, setActiveQuarter] = useState('FR');
  const [activeIot, setActiveIot] = useState(IOT_TABS[0].id);
  const [activeRole, setActiveRole] = useState(IHERD_ROLES[0].id);

  // Smooth auto-sliding carousel for Working Principle (pauses when hovered/touched)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % WORKING_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#F3F7F5] font-[var(--font-corp)] text-[#0F172A]">
      {/* Balanced Full-Page Corporate Background Image (bounded strictly to this page so Footer stays fully visible) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#E5ECE8]"
      >
        <div
          className="h-full w-full opacity-[0.38] brightness-[1.05] contrast-[1.02] saturate-[0.76]"
          style={{
            backgroundImage: "url('/images/heroes/institutional-enquiries-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F8F6]/62 via-[#F6F9F7]/56 to-[#E7EFEA]/66" />
      </div>

      <ScrollProgress />
      <BackToTop />

      {/* 1. FULL-FRAME HERO WITH ACTUAL QMT (QUADMASTEST) PRODUCT & SUBTLE SCIENTIFIC GRAPHICS */}
      <section
        id="overview"
        className="relative flex min-h-[calc(100vh-80px)] scroll-mt-[80px] items-center overflow-hidden bg-[#041A12] text-white"
      >
        {/* Original crisp precision dairy parlor background restored behind the QMT showcase */}
        <img
          src="/images/heroes/technology-hero-bg.jpg"
          alt="Precision dairy milking parlor and research corridor"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041A12]/90 via-[#062319]/70 to-[#062319]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#16A374]/20 blur-[110px]"
        />

        <div className="relative mx-auto grid w-full max-w-[1380px] items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-10">
          {/* Left Column: Copy, CTAs & Sequential Hero Specs */}
          <div className="lg:col-span-7">
            <p className="reveal-load text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#9EE2C3]">
              Technology &amp; Research
            </p>
            <h1
              className="reveal-load mt-2.5 max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.25rem]"
              style={{ fontFamily: 'var(--font-editorial)', '--reveal-delay': '80ms' }}
            >
              Non-invasive veterinary science built for the farm gate.
            </h1>
            <p
              className="reveal-load mt-3.5 max-w-2xl text-[16px] leading-[1.65] text-[#E2EFE9] sm:text-[17px]"
              style={{ '--reveal-delay': '160ms' }}
            >
              Chimertech Private Limited develops rapid, point-of-care bioelectronic devices,
              inline IoT systems, and connected digital platforms for sustainable animal husbandry
              and dairy healthcare.
            </p>

            <div className="reveal-load mt-6 flex flex-wrap gap-3.5" style={{ '--reveal-delay': '240ms' }}>
              <Link
                to="/contact?type=demo&subject=Technology+Platform"
                className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[15px] font-bold text-[#0B4F3A] transition-all duration-300 ease-out hover:scale-[1.04] hover:bg-[#138560] hover:text-white active:scale-[0.98]"
              >
                Request Technical Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#telemetry"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollToSection('telemetry', 1100, 128);
                }}
                className="inline-flex items-center rounded-md border border-white/60 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.04] hover:border-white hover:bg-white hover:text-[#0B4F3A] active:scale-[0.98]"
              >
                Explore Quarter-Wise Data
              </a>
            </div>

            <SequentialHeroSpecs />
          </div>

          {/* Right Column: Actual QMT (Quadmastest) Product Showcase */}
          <div className="reveal-load relative flex flex-col items-center justify-center lg:col-span-5" style={{ '--reveal-delay': '200ms' }}>
            <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[340px] sm:w-[340px] lg:h-[390px] lg:w-[390px]">
              {/* Subtle breathing diagnostic pulse ring */}
              <div
                aria-hidden="true"
                className="qmt-pulse-ring absolute inset-4 rounded-full border border-[#9EE2C3]/35"
              />
              {/* Subtle rotating orbital SVG graphic */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                className="qmt-orbit absolute inset-0 h-full w-full text-[#9EE2C3]/30"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="166"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="6 10"
                />
                <circle cx="180" cy="14" r="4" fill="#9EE2C3" />
                <circle cx="346" cy="180" r="3" fill="#9EE2C3" opacity="0.65" />
              </svg>
              {/* Subtle radial glow halo directly behind QMT */}
              <div
                aria-hidden="true"
                className="absolute inset-10 rounded-full bg-gradient-to-tr from-[#138560]/35 via-[#9EE2C3]/15 to-transparent blur-2xl"
              />
              {/* Real transparent QMT (Quadmastest) cutout */}
              <img
                src="/images/technology/quadmastest-cutout.webp"
                alt="Chimertech Quadmastest (QMT) reagent-free subclinical mastitis detector"
                className="qmt-float relative z-10 max-h-[88%] max-w-[88%] object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.48)]"
              />
            </div>

            <div className="mt-2 text-center">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#9EE2C3]">
                Flagship Device · Quadmastest (QMT)
              </p>
              <p className="mt-1 text-[13.5px] text-[#DCECE5]">
                Reagent-free EC &amp; temperature sensing · 4-quarter profiling · iHerd synced
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY HORIZONTAL SECTION SUB-NAV */}
      <div className="sticky top-[80px] z-30 border-b border-[#DCE5E0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1380px] items-center gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {SECTION_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToSection(
                  item.href.slice(1),
                  1100,
                  item.href === '#overview' ? 80 : 128
                );
              }}
              className="shrink-0 whitespace-nowrap py-3.5 text-[13.5px] font-semibold text-[#1E293B] transition-all duration-200 hover:scale-[1.05] hover:text-[#0B4F3A] active:text-[#0B4F3A]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* 2. OUR FOCUS — INTERACTIVE SECTION CARD */}
      <section
        id="focus"
        className="scroll-mt-[128px] bg-transparent px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="group/sec mx-auto w-full max-w-[1380px] rounded-2xl border border-[#DCE5E0]/45 bg-transparent p-6 transition-all duration-300 ease-out hover:border-[#0B4F3A]/55 hover:bg-white hover:shadow-[0_22px_52px_rgba(6,33,24,0.18)] sm:p-10 lg:p-12">
          <Reveal>
            <div className="w-full border-l-4 border-[#0B4F3A] pl-6 sm:pl-8">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2
                  className="text-2xl font-extrabold tracking-[-0.02em] text-[#0B4F3A] sm:text-3xl"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Our Focus
                </h2>
                <span className="text-[14px] font-semibold text-[#1E293B] transition-colors duration-300 group-hover/sec:text-[#0F172A]">
                  Science &amp; Sustainability
                </span>
              </div>
              <p className="mt-3 w-full text-[17.5px] font-medium leading-[1.72] text-[#0F172A] sm:text-[19px]">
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

      {/* 3. MASTITIS MANAGEMENT CONTINUUM — INTERACTIVE SECTION CARD */}
      <section className="bg-transparent px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="group/sec mx-auto w-full max-w-[1380px] rounded-2xl border border-[#DCE5E0]/45 bg-transparent p-4 transition-all duration-300 ease-out hover:border-[#0B4F3A]/55 hover:bg-white hover:shadow-[0_22px_52px_rgba(6,33,24,0.18)] sm:p-10 lg:p-12">
          <Reveal className="mb-10 max-w-3xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
              Mastitis Management
            </p>
            <h2
              className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              One stop solution for mastitis management
            </h2>
            <p className="mt-2.5 text-[16px] font-medium text-[#0F172A]">
              Prevention, detection, and recovery protocols designed to work together across the
              dairy herd.
            </p>
          </Reveal>

          <div className="space-y-8">
            {MASTITIS_CONTINUUM.map((item, idx) => (
              <MastitisContinuumCard key={item.slug} item={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WORKING PRINCIPLE — INTERACTIVE HEADER CARD + FULL-SCREEN-WIDTH SLIDING CAROUSEL */}
      <section
        id="principle"
        className="scroll-mt-[128px] bg-transparent py-8 lg:py-10"
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="group/sec mx-auto mb-6 flex w-full max-w-[1380px] flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#DCE5E0]/45 bg-transparent p-6 transition-all duration-300 ease-out hover:border-[#0B4F3A]/55 hover:bg-white hover:shadow-[0_22px_52px_rgba(6,33,24,0.18)] sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
              01 · Working Principle
            </p>
            <h2
              className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              How reagent-free bioelectronic mastitis detection works
            </h2>
            <p className="mt-2.5 text-[16px] font-medium text-[#0F172A]">
              Designed to detect subclinical inflammation early—without liquid reagents, test
              strips, or laboratory turnaround delays.
            </p>
          </div>
          </div>
        </div>

        {/* Full-screen-width Sliding Flash Card (tinted readable glass at rest, rich dark emerald spotlight + progress bar + full-card & dots zoom on hover!) */}
        <div
          className="group/flash relative mx-auto w-full max-w-full overflow-hidden border-y border-[#0B4F3A]/15 bg-white/60 backdrop-blur-[2px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.012] hover:border-[#0A2018] hover:bg-[#0A2018] hover:shadow-[0_24px_54px_rgba(6,33,24,0.32)] active:scale-[1.006] active:bg-[#0A2018]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          {/* Subtle animated stage progress track */}
          <div aria-hidden="true" className="h-[3px] w-full bg-[#0B4F3A]/10 group-hover/flash:bg-white/10">
            <div
              className="h-full bg-[#0B4F3A] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/flash:bg-[#9EE2C3]"
              style={{ width: `${((slideIdx + 1) / WORKING_SLIDES.length) * 100}%` }}
            />
          </div>

          <div
            className="flex w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${slideIdx * 100}%)` }}
          >
            {WORKING_SLIDES.map((slide) => (
              <div
                key={slide.num}
                tabIndex={0}
                className="flex min-h-[360px] w-full shrink-0 cursor-pointer items-center bg-transparent sm:min-h-[410px]"
              >
                <div className="mx-auto grid w-full max-w-[1380px] items-center gap-8 px-6 py-14 sm:px-10 md:grid-cols-12 lg:py-20">
                  <div className="md:col-span-3">
                    <span
                      className="inline-block text-7xl font-extrabold leading-none text-[#0B4F3A]/35 transition-colors duration-300 group-hover/flash:text-white group-active/flash:text-white sm:text-8xl lg:text-[7rem]"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {slide.num}
                    </span>
                  </div>
                  <div className="md:col-span-9">
                    <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B4F3A] transition-colors duration-300 group-hover/flash:text-[#9EE2C3] group-active/flash:text-[#9EE2C3]">
                      {slide.tag}
                    </p>
                    <h3
                      className="mt-3 text-3xl font-extrabold leading-tight text-[#0F172A] transition-colors duration-300 group-hover/flash:text-white group-active/flash:text-white sm:text-4xl lg:text-[2.75rem]"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {slide.title}
                    </h3>
                    <p className="mt-4 max-w-3xl text-[17.5px] font-medium leading-[1.7] text-[#0F172A] transition-colors duration-300 group-hover/flash:text-[#D8E8E0] group-active/flash:text-[#D8E8E0] sm:text-[19px]">
                      {slide.text}
                    </p>
                    <p className="mt-6 inline-block rounded-full border border-[#0B4F3A]/35 bg-[#ECF8F2]/80 px-4 py-1.5 text-[13.5px] font-semibold text-[#0B4F3A] transition-colors duration-300 group-hover/flash:border-[#9EE2C3]/35 group-hover/flash:bg-[#0D3326] group-hover/flash:text-[#D6F5E6] group-active/flash:border-[#9EE2C3]/35 group-active/flash:bg-[#0D3326] group-active/flash:text-[#D6F5E6]">
                      {slide.highlight}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slide Dots — inside the full-card hover zoom wrapper */}
          <div className="flex items-center justify-center gap-2.5 pb-6 transition-transform duration-300 group-hover/flash:scale-[1.06]">
            {WORKING_SLIDES.map((s, i) => (
              <button
                key={s.num}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Go to slide ${s.num}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  slideIdx === i
                    ? 'w-9 bg-[#0B4F3A] group-hover/flash:bg-[#9EE2C3] group-active/flash:bg-[#9EE2C3]'
                    : 'w-2.5 bg-[#0F172A]/25 hover:bg-[#0F172A]/55 group-hover/flash:bg-white/35 group-hover/flash:hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. OFFICIAL QUARTER-WISE TELEMETRY DATA — INTERACTIVE SECTION CARD */}
      <section
        id="telemetry"
        className="scroll-mt-[128px] bg-transparent px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="group/sec mx-auto w-full max-w-[1380px] rounded-2xl border border-[#DCE5E0]/45 bg-transparent p-6 transition-all duration-300 ease-out hover:border-[#0B4F3A]/55 hover:bg-white hover:shadow-[0_22px_52px_rgba(6,33,24,0.18)] sm:p-10 lg:p-12">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#DCE5E0] pb-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
                02 · Quarter-Wise Data
              </p>
              <h2
                className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Official QuadMastest iQ example readings
              </h2>
              <p className="mt-2 text-[15.5px] font-medium text-[#0F172A]">
                Select any quarter to inspect the official electrical conductivity, temperature, and
                classification example published on chimertech.com.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {QUARTER_READINGS.map((q) => (
                <button
                  key={q.code}
                  type="button"
                  onClick={() => setActiveQuarter(q.code)}
                  className={`rounded-md border px-3.5 py-2 text-[13.5px] font-semibold transition ${
                    activeQuarter === q.code
                      ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white'
                      : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#0B4F3A] hover:text-[#0B4F3A]'
                  }`}
                >
                  {q.code} · {q.name}
                </button>
              ))}
              <div className="ml-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const i = QUARTER_READINGS.findIndex((x) => x.code === activeQuarter);
                    setActiveQuarter(
                      QUARTER_READINGS[(i - 1 + QUARTER_READINGS.length) % QUARTER_READINGS.length]
                        .code
                    );
                  }}
                  aria-label="Previous quarter"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B4F3A] bg-white text-[#0B4F3A] transition hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const i = QUARTER_READINGS.findIndex((x) => x.code === activeQuarter);
                    setActiveQuarter(QUARTER_READINGS[(i + 1) % QUARTER_READINGS.length].code);
                  }}
                  aria-label="Next quarter"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B4F3A] bg-white text-[#0B4F3A] transition hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* 2x2 Quarter Grid */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {QUARTER_READINGS.map((q) => {
                const selected = q.code === activeQuarter;
                return (
                  <button
                    key={q.code}
                    type="button"
                    onClick={() => setActiveQuarter(q.code)}
                    className={`overflow-hidden rounded-lg border-2 bg-white text-left transition-all duration-200 hover:scale-[1.02] ${
                      selected ? `${q.tileBorder} shadow-sm` : 'border-[#E5EAE7] hover:border-[#0B4F3A]/50'
                    }`}
                  >
                    <div className={`h-1.5 w-full ${q.tileBar}`} />
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-lg font-extrabold text-[#0F172A]">{q.code}</span>
                        <span
                          className={`rounded border px-2 py-0.5 text-[11px] font-bold ${q.statusStyle}`}
                        >
                          {q.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13px] font-medium text-[#1E293B]">{q.name}</p>
                      <p className="mt-4 text-xl font-extrabold tabular-nums text-[#0F172A]">
                        {q.ec}
                      </p>
                      <p className="text-[12.5px] font-medium tabular-nums text-[#1E293B]">Temp: {q.temp}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Quarter Readout — Smooth Horizontal Slider (no respawn flash) */}
            <div className="overflow-hidden lg:col-span-4">
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{
                  transform: `translateX(-${Math.max(
                    0,
                    QUARTER_READINGS.findIndex((x) => x.code === activeQuarter)
                  ) * 100}%)`,
                }}
              >
                {QUARTER_READINGS.map((q) => (
                  <div key={q.code} className="w-full shrink-0 px-0.5">
                    <div className="overflow-hidden rounded-lg border border-[#DCE5E0] bg-white">
                      <div className="flex items-center justify-between border-b border-[#DCE5E0] bg-[#F4F8F6] px-5 py-4">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B4F3A]">
                            Selected Quarter
                          </p>
                          <h3 className="text-xl font-extrabold text-[#0F172A]">
                            {q.code} — {q.name}
                          </h3>
                        </div>
                        <span
                          className={`rounded border px-2.5 py-1 text-[12px] font-bold ${q.statusStyle}`}
                        >
                          {q.status}
                        </span>
                      </div>
                      <dl className="divide-y divide-[#E5EAE7] px-5">
                        <div className="flex justify-between py-3 text-[14px]">
                          <dt className="font-medium text-[#1E293B]">Conductivity (EC)</dt>
                          <dd className="font-bold tabular-nums text-[#0F172A]">{q.ec}</dd>
                        </div>
                        <div className="flex justify-between py-3 text-[14px]">
                          <dt className="font-medium text-[#1E293B]">Temperature</dt>
                          <dd className="font-bold tabular-nums text-[#0F172A]">{q.temp}</dd>
                        </div>
                      </dl>
                      <div className="space-y-3 border-t border-[#E5EAE7] p-5 text-[14.5px] leading-relaxed">
                        <p className="font-medium text-[#0F172A]">{q.description}</p>
                        <div className="border-t border-[#E5EAE7] pt-3">
                          <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0B4F3A]">
                            Recommended Action
                          </p>
                          <p className="mt-1 font-medium text-[#0F172A]">{q.action}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real iHerd App Screen — HEADING ABOVE THE IMAGE */}
            <div className="lg:col-span-3">
              <div className="group overflow-hidden rounded-lg border border-[#DCE5E0] bg-white p-4">
                <h3 className="mb-3 border-b border-[#E5EAE7] pb-2 text-center text-[14px] font-bold text-[#0B4F3A]">
                  Quarter Analysis Map — iHerd App
                </h3>
                <div className="overflow-hidden bg-white">
                  <img
                    src="/images/technology/iherd-quarter-map.webp"
                    alt="Official QuadMastest iQ quarter analysis map in iHerd mobile app"
                    className="mx-auto h-72 w-full object-contain transition-transform duration-300 group-hover:scale-[1.06] group-active:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* MOVED UNDER OFFICIAL READINGS: Standard Field Unit, Pro & Published Key Specifications */}
          <div className="mt-14 grid items-stretch gap-8 border-t border-[#DCE5E0] pt-12 lg:grid-cols-12">
            {/* Standard Field Unit — Heading ABOVE Image */}
            <Link
              to="/products/quadmastest"
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE5E0] bg-white p-6 transition-all duration-300 hover:border-[#0B4F3A] hover:shadow-md lg:col-span-4"
            >
              <div className="mb-4 border-b border-[#E5EAE7] pb-3">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0B4F3A]">
                  Standard Field Unit
                </p>
                <h3 className="origin-left mt-1 text-xl font-extrabold text-[#0F172A] transition-transform duration-200 group-hover:scale-[1.03] group-hover:text-[#0B4F3A]">
                  Quadmastest
                </h3>
              </div>
              <div className="flex h-60 items-center justify-center overflow-hidden bg-white p-4">
                <img
                  src="/images/technology/quadmastest-cutout.webp"
                  alt="Quadmastest handheld detector"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.09] group-active:scale-[1.05]"
                />
              </div>
            </Link>

            {/* Cooperatives & Camps (Pro) — Heading ABOVE Image */}
            <Link
              to="/products/quadmastest-pro"
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE5E0] bg-white p-6 transition-all duration-300 hover:border-[#0B4F3A] hover:shadow-md lg:col-span-4"
            >
              <div className="mb-4 border-b border-[#E5EAE7] pb-3">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0B4F3A]">
                  Cooperatives &amp; Camps
                </p>
                <h3 className="origin-left mt-1 text-xl font-extrabold text-[#0F172A] transition-transform duration-200 group-hover:scale-[1.03] group-hover:text-[#0B4F3A]">
                  Quadmastest Pro
                </h3>
              </div>
              <div className="flex h-60 items-center justify-center overflow-hidden bg-white p-4">
                <img
                  src="/images/products/quadmastest-pro.webp"
                  alt="Quadmastest Pro with portable wireless thermal printer"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.09] group-active:scale-[1.05]"
                />
              </div>
            </Link>

            {/* Published Key Specifications Table */}
            <div className="overflow-hidden rounded-xl border border-[#DCE5E0] bg-white lg:col-span-4">
              <div className="border-b border-[#DCE5E0] bg-[#0B4F3A] px-5 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.09em] text-white">
                Published Key Specifications
              </div>
              <table className="w-full text-left text-[14.5px]">
                <tbody className="divide-y divide-[#E5EAE7]">
                  <tr>
                    <th className="px-5 py-4 font-semibold text-[#1E293B]">Detection Threshold</th>
                    <td className="px-5 py-4 text-right font-bold text-[#0F172A]">
                      ~200,000 SC/mL
                    </td>
                  </tr>
                  <tr>
                    <th className="px-5 py-4 font-semibold text-[#1E293B]">Test Turnaround</th>
                    <td className="px-5 py-4 text-right font-bold text-[#0F172A]">~10 seconds</td>
                  </tr>
                  <tr>
                    <th className="px-5 py-4 font-semibold text-[#1E293B]">Accuracy</th>
                    <td className="px-5 py-4 text-right font-bold text-[#0F172A]">98.6%</td>
                  </tr>
                  <tr>
                    <th className="px-5 py-4 font-semibold text-[#1E293B]">Reagents / Strips</th>
                    <td className="px-5 py-4 text-right font-bold text-[#0B4F3A]">
                      None required
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONNECTED IoT & AI MILK ANALYSIS — INTERACTIVE SECTION CARD */}
      <section
        id="iot-systems"
        className="scroll-mt-[128px] bg-transparent px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="group/sec mx-auto w-full max-w-[1380px] rounded-2xl border border-[#DCE5E0]/45 bg-transparent p-6 transition-all duration-300 ease-out hover:border-[#0B4F3A]/55 hover:bg-white hover:shadow-[0_22px_52px_rgba(6,33,24,0.18)] sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
              03 · Chimertech IoT’s &amp; AI Solutions
            </p>
            <h2
              className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-4xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              One connected IoT ecosystem for smarter dairy farming
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5E0] pb-0">
            <div
              className="flex gap-8 overflow-x-auto"
              role="tablist"
              aria-label="Chimertech IoT systems"
            >
              {IOT_TABS.map((t) => {
                const selected = t.id === activeIot;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIot(t.id)}
                    className={`shrink-0 whitespace-nowrap border-b-2 pb-3 text-[15px] font-bold transition-colors ${
                      selected
                        ? 'border-[#0B4F3A] text-[#0B4F3A]'
                        : 'border-transparent text-[#0F172A] hover:text-[#0B4F3A]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2 pb-2">
              <button
                type="button"
                onClick={() => {
                  const i = IOT_TABS.findIndex((x) => x.id === activeIot);
                  setActiveIot(IOT_TABS[(i - 1 + IOT_TABS.length) % IOT_TABS.length].id);
                }}
                aria-label="Previous IoT system"
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B4F3A] bg-white text-[#0B4F3A] transition hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const i = IOT_TABS.findIndex((x) => x.id === activeIot);
                  setActiveIot(IOT_TABS[(i + 1) % IOT_TABS.length].id);
                }}
                aria-label="Next IoT system"
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B4F3A] bg-white text-[#0B4F3A] transition hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Smooth Horizontal Slider for IoT Systems (no respawn flash) */}
          <div className="mt-8 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${Math.max(
                  0,
                  IOT_TABS.findIndex((x) => x.id === activeIot)
                ) * 100}%)`,
              }}
            >
              {IOT_TABS.map((item) => (
                <div key={item.id} className="grid w-full shrink-0 items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    {item.mode === 'phones' ? (
                      <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#DCE5E0] bg-white p-6">
                        <figure className="group flex flex-col items-center">
                          <figcaption className="mb-2 text-[13px] font-bold text-[#0B4F3A]">
                            Quarter Analysis Map
                          </figcaption>
                          <div className="overflow-hidden bg-white">
                            <img
                              src="/images/technology/iherd-quarter-map.webp"
                              alt="QuadMastest iQ quarter analysis map"
                              className="h-64 w-full object-contain transition-transform duration-300 group-hover:scale-[1.07] sm:h-72"
                            />
                          </div>
                        </figure>
                        <figure className="group flex flex-col items-center">
                          <figcaption className="mb-2 text-[13px] font-bold text-[#0B4F3A]">
                            Inline Test History
                          </figcaption>
                          <div className="overflow-hidden bg-white">
                            <img
                              src="/images/technology/iherd-inline-history.webp"
                              alt="iHerd inline QMT mastitis test history"
                              className="h-64 w-full object-contain transition-transform duration-300 group-hover:scale-[1.07] sm:h-72"
                            />
                          </div>
                        </figure>
                      </div>
                    ) : (
                      <div className="group flex h-[360px] items-center justify-center overflow-hidden rounded-xl border border-[#DCE5E0] bg-white p-6">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.08] group-active:scale-[1.05]"
                        />
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-6">
                    <h3
                      className="text-2xl font-extrabold tracking-[-0.015em] text-[#0F172A] sm:text-3xl"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {item.heading}
                    </h3>
                    <p className="mt-3 text-[16px] font-medium leading-[1.72] text-[#0F172A]">
                      {item.description}
                    </p>

                    <dl className="mt-6 divide-y divide-[#E5EAE7] border-y border-[#E5EAE7]">
                      {item.specs.map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 py-3 text-[14.5px]">
                          <dt className="font-semibold text-[#1E293B]">{k}</dt>
                          <dd className="text-right font-semibold text-[#0F172A]">{v}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6">
                      <Link
                        to={item.ctaTo}
                        className="inline-flex items-center gap-2 rounded-md bg-[#0B4F3A] px-6 py-3 text-[14.5px] font-bold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-[#063225] active:scale-[0.98]"
                      >
                        {item.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Stage System Data Pipeline — Tall Half-Frame Height + Pronounced Zoom & Green Hover */}
          <div className="mt-14">
            <div className="rounded-t-xl border border-[#DCE5E0] bg-[#F4F8F6] px-6 py-4 text-[13px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
              System Data Pipeline
            </div>
            <div className="grid gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-5">
              {PIPELINE.map((p) => (
                <div
                  key={p.step}
                  tabIndex={0}
                  className="group relative flex min-h-[260px] cursor-pointer flex-col justify-between rounded-xl border border-[#DCE5E0] bg-white p-7 shadow-sm transition-all duration-300 ease-out hover:z-20 hover:-translate-y-1.5 hover:scale-[1.05] hover:border-[#0B4F3A] hover:bg-[#0B4F3A] hover:shadow-[0_20px_42px_rgba(11,79,58,0.28)] focus:border-[#0B4F3A] focus:bg-[#0B4F3A] active:scale-[1.03] active:border-[#0B4F3A] active:bg-[#0B4F3A] sm:min-h-[300px] lg:min-h-[340px] lg:p-8"
                >
                  <p
                    className="text-4xl font-extrabold tabular-nums text-[#0B4F3A] transition-all duration-300 group-hover:scale-[1.06] group-hover:text-white group-focus:text-white group-active:text-white lg:text-5xl"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    {p.step}
                  </p>
                  <div className="mt-8">
                    <p className="text-[19px] font-extrabold leading-snug text-[#0F172A] transition-colors duration-300 group-hover:text-white group-focus:text-white group-active:text-white">
                      {p.name}
                    </p>
                    <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-[#1E293B] transition-colors duration-300 group-hover:text-[#E8F4EE] group-focus:text-[#E8F4EE] group-active:text-[#E8F4EE]">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. iHERD DIGITAL PLATFORM — INTERACTIVE SECTION CARD */}
      <section
        id="iherd"
        className="scroll-mt-[128px] bg-transparent px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="group/sec mx-auto w-full max-w-[1380px] space-y-16 rounded-2xl border border-[#DCE5E0]/45 bg-transparent p-6 transition-all duration-300 ease-out hover:border-[#0B4F3A]/55 hover:bg-white hover:shadow-[0_22px_52px_rgba(6,33,24,0.18)] sm:p-10 lg:p-12">
          {/* Spotlight Split */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="group overflow-hidden rounded-xl border border-[#DCE5E0] bg-white lg:col-span-7">
              <img
                src="/images/technology/iherd-hero.webp"
                alt="Dairy farmer using the official iHerd mobile app"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-right transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
                04 · iHerd Mobile App
              </p>
              <h2
                className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] text-[#0F172A]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                iHerd: Kisan Dost, Herd Partner
              </h2>
              <p className="mt-3 text-[16px] font-medium leading-[1.72] text-[#0F172A]">
                Developed by Chimertech Private Limited, iHerd is an integrated digital platform
                connecting dairy farmers to trained Paravets, certified Veterinarians, and
                authorized sellers for Disease Management, Disease Diagnosis, Artificial
                Insemination, and Vaccination support.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://play.google.com/store/apps/details?id=com.chimertech.iherd&hl=en_IN"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B4F3A] px-6 py-3 text-[14.5px] font-bold text-white transition-transform duration-200 hover:scale-[1.06] hover:shadow-lg active:scale-[0.98]"
                >
                  Get on Google Play
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  to="/contact?type=demo&subject=iHerd+App"
                  className="inline-flex items-center rounded-md border-2 border-[#0B4F3A] bg-white px-6 py-3 text-[14.5px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.04] hover:bg-[#0B4F3A] hover:text-white active:scale-[0.98] active:bg-[#0B4F3A] active:text-white"
                >
                  Onboarding Enquiry
                </Link>
              </div>
            </div>
          </div>

          {/* Underline Role Tabs + Smooth Left/Right Carousel Slide */}
          <div>
            <div className="flex flex-col justify-between gap-4 border-b border-[#DCE5E0] sm:flex-row sm:items-end">
              <h3
                className="pb-3 text-2xl font-extrabold text-[#0F172A]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Platform Roles
              </h3>
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex gap-7" role="tablist" aria-label="iHerd user roles">
                  {IHERD_ROLES.map((r) => {
                    const selected = r.id === activeRole;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveRole(r.id)}
                        className={`border-b-2 pb-3 text-[14.5px] font-bold transition-colors ${
                          selected
                            ? 'border-[#0B4F3A] text-[#0B4F3A]'
                            : 'border-transparent text-[#0F172A] hover:text-[#0B4F3A]'
                        }`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-1.5 pb-2">
                  <button
                    type="button"
                    onClick={() => {
                      const i = IHERD_ROLES.findIndex((x) => x.id === activeRole);
                      setActiveRole(
                        IHERD_ROLES[(i - 1 + IHERD_ROLES.length) % IHERD_ROLES.length].id
                      );
                    }}
                    aria-label="Previous role"
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B4F3A] bg-white text-[#0B4F3A] transition hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const i = IHERD_ROLES.findIndex((x) => x.id === activeRole);
                      setActiveRole(IHERD_ROLES[(i + 1) % IHERD_ROLES.length].id);
                    }}
                    aria-label="Next role"
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B4F3A] bg-white text-[#0B4F3A] transition hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{
                  transform: `translateX(-${Math.max(
                    0,
                    IHERD_ROLES.findIndex((x) => x.id === activeRole)
                  ) * 100}%)`,
                }}
              >
                {IHERD_ROLES.map((item) => (
                  <div
                    key={item.id}
                    className="grid w-full shrink-0 items-center gap-10 lg:grid-cols-12"
                  >
                    <div className="group mx-auto w-full max-w-[360px] overflow-hidden rounded-xl border border-[#DCE5E0] bg-white lg:col-span-4">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="lg:col-span-8">
                      <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#0B4F3A]">
                        For {item.label}
                      </p>
                      <h4
                        className="mt-1.5 text-2xl font-extrabold text-[#0F172A] sm:text-3xl"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        {item.title}
                      </h4>
                      <p className="mt-3 max-w-2xl text-[16px] font-medium leading-[1.72] text-[#0F172A]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Body Condition Score (BCS) */}
          <div className="grid items-center gap-10 border-t border-[#E5EAE7] pt-14 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
                Digital Assessment
              </p>
              <h3
                className="mt-1.5 text-2xl font-extrabold text-[#0F172A] sm:text-3xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Body Condition Score (BCS)
              </h3>
              <p className="mt-3 text-[16px] font-medium leading-[1.72] text-[#0F172A]">
                Digitally assess, record, and monitor the Body Condition Score (BCS) of every
                animal. Make smarter feeding, breeding, and health management decisions with
                real-time insights and historical performance tracking.
              </p>
            </div>
            <div className="group order-1 overflow-hidden rounded-xl border border-[#DCE5E0] bg-white lg:order-2 lg:col-span-7">
              <img
                src="/images/technology/iherd-bcs.webp"
                alt="iHerd Body Condition Score mobile monitoring"
                loading="lazy"
                className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </div>
          </div>

          {/* 4 App Screens */}
          <div className="border-t border-[#E5EAE7] pt-14">
            <div className="mb-8 flex items-baseline justify-between border-b border-[#DCE5E0] pb-3">
              <h3
                className="text-2xl font-extrabold text-[#0F172A]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Inside the iHerd App
              </h3>
              <a
                href="https://play.google.com/store/apps/details?id=com.chimertech.iherd&hl=en_IN"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-bold text-[#0B4F3A] hover:underline"
              >
                Google Play
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {APP_SCREENS.map((s) => (
                <figure key={s.label} className="group flex flex-col items-center">
                  <figcaption className="mb-3 text-[14px] font-bold text-[#0B4F3A]">
                    {s.label}
                  </figcaption>
                  <div className="w-full max-w-[205px] overflow-hidden rounded-xl border border-[#DCE5E0] bg-white p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-[1.06] group-active:scale-[1.04]">
                    <img
                      src={s.src}
                      alt={s.label}
                      loading="lazy"
                      className="aspect-[9/20] w-full rounded-lg object-cover object-top"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. OPERATIONAL IMPACT CARDS — INTERACTIVE SECTION CARD & AMR BANNER */}
      <section id="impact" className="scroll-mt-[128px] bg-transparent px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
        <div className="mx-auto w-full max-w-[1380px] space-y-10">
          <div className="group/sec rounded-2xl border border-[#DCE5E0]/45 bg-transparent p-6 transition-all duration-300 ease-out hover:border-[#0B4F3A]/55 hover:bg-white hover:shadow-[0_22px_52px_rgba(6,33,24,0.18)] sm:p-10 lg:p-12">
            <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Left column filled cleanly so no awkward empty white space sits beneath the heading */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#052E22]">
                  05 · Farm-Level Benefits
                </p>
                <h2
                  className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-black sm:text-4xl lg:text-[2.65rem]"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Operational impact across dairy stakeholders
                </h2>
                <p className="mt-4 text-[15.5px] font-semibold leading-[1.7] text-black">
                  From smallholder farms and visiting veterinarians to large dairy cooperatives and
                  milk unions, Chimertech’s reagent-free diagnostics and connected tools deliver
                  faster decisions, lower recurring costs, and measurable herd-health visibility.
                </p>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#475569]/45 pt-5 text-[14.5px] font-semibold">
                <p className="text-black">
                  <strong className="font-extrabold text-[#052E22]">Farmers:</strong> Early quarter
                  detection &amp; healthy yield protection.
                </p>
                <p className="text-black">
                  <strong className="font-extrabold text-[#052E22]">Veterinarians:</strong> 10-second
                  field readouts synced directly to iHerd.
                </p>
                <p className="text-black">
                  <strong className="font-extrabold text-[#052E22]">Cooperatives:</strong>{' '}
                  Longitudinal records across camps &amp; milk unions.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {BENEFITS.map((b) => (
                <article
                  key={b.num}
                  tabIndex={0}
                  className="group relative cursor-pointer rounded-xl border border-[#DCE5E0] bg-white p-7 transition-all duration-300 ease-out hover:z-10 hover:scale-[1.04] hover:border-[#0B4F3A] hover:bg-[#0B4F3A] hover:shadow-[0_18px_38px_rgba(11,79,58,0.22)] focus:border-[#0B4F3A] focus:bg-[#0B4F3A] active:scale-[1.03] active:border-[#0B4F3A] active:bg-[#0B4F3A]"
                >
                  <p className="text-[14px] font-extrabold tabular-nums text-[#0B4F3A] transition-colors duration-300 group-hover:text-white group-focus:text-white group-active:text-white">
                    {b.num}
                  </p>
                  <h3
                    className="mt-2.5 text-[19px] font-extrabold text-[#0F172A] transition-colors duration-300 group-hover:text-white group-focus:text-white group-active:text-white"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    {b.title}
                  </h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-[#1E293B] transition-colors duration-300 group-hover:text-[#E8F4EE] group-focus:text-[#E8F4EE] group-active:text-[#E8F4EE]">
                    {b.text}
                  </p>
                </article>
              ))}
            </div>
            </div>
          </div>

          {/* ANTIMICROBIAL STEWARDSHIP BANNER — AI Background Image + Card & Button Hovers */}
          <div className="group relative overflow-hidden rounded-2xl bg-[#062118] text-white shadow-lg transition-all duration-300 ease-out hover:scale-[1.015] hover:shadow-[0_24px_50px_rgba(6,33,24,0.3)] active:scale-[1.01]">
            <img
              src="/images/heroes/amr-banner-bg.jpg"
              alt="Healthy dairy cow cared for sustainably"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#041911]/95 via-[#072B1E]/82 to-[#072B1E]/45"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
              <div className="max-w-2xl">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#9EE2C3]">
                  Antimicrobial Stewardship
                </p>
                <h2
                  className="mt-2.5 text-3xl font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Fighting antimicrobial resistance (AMR) in dairy.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#E2EFE9]">
                  Subclinical mastitis often goes undetected until it becomes severe, triggering
                  heavy antibiotic treatments and milk rejection. Early reagent-free screening
                  empowers farmers to intervene sooner with herbal and hygiene protocols—protecting
                  consumers, cattle, and farm income.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/contact?type=demo&subject=Technology+Platform"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.05] hover:bg-[#138560] hover:text-white active:scale-[0.98] active:bg-[#138560] active:text-white"
                >
                  Request Technical Demo
                </Link>
                <Link
                  to="/contact?type=research"
                  className="inline-flex items-center gap-2 rounded-md border-2 border-white/75 bg-white/10 px-6 py-3.5 text-[14.5px] font-bold text-white backdrop-blur-sm transition-all duration-200 hover:scale-[1.05] hover:border-white hover:bg-white hover:text-[#0B4F3A] active:scale-[0.98] active:bg-white active:text-[#0B4F3A]"
                >
                  R&amp;D Collaboration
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
