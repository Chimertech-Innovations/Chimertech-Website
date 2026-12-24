import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Microscope, Leaf, Milk, Tractor } from 'lucide-react';

const IMG = '/images/products/';

// Add your client logo file names here (files go in public/images/clients)
const CLIENTS = [];

const SOLUTIONS = [
  [Microscope, 'Rapid diagnostics', 'Mastitis, pregnancy and disease test kits.', 'from-sky-500 to-indigo-600'],
  [Leaf, 'Herbal udder care', 'Mastoveda, Fine Kine and teat care.', 'from-emerald-500 to-teal-700'],
  [Milk, 'Milking solutions', 'Milking machines, liners and spares.', 'from-amber-400 to-orange-600'],
  [Tractor, 'Farm equipment', 'Chaff cutters, water bowls and tools.', 'from-fuchsia-500 to-rose-600'],
];

const PRODUCTS = [
  { name: 'Quadmastest Pro with wireless printer', cat: 'Diagnostics', mrp: 27500, price: 24500, img: 'quadmastest pro.avif' },
  { name: 'PregKine Bovine Pregnancy Kit (1 test)', cat: 'Diagnostics', mrp: 599, price: 519, img: 'pregkine.avif' },
  { name: 'California Mastitis Test Kit with paddle', cat: 'Diagnostics', mrp: 999, price: 499 },
  { name: 'Mastoveda', cat: 'Animal care', mrp: 1000, price: 699, img: 'mastoveda.avif' },
  { name: 'Fine Kine', cat: 'Animal care', mrp: 1000, price: 690 },
  { name: 'H-Udderon herbal teat spray', cat: 'Animal care', mrp: 499, price: 349 },
  { name: 'Dairy Flow 200 milking machine', cat: 'Equipment', mrp: 38000, price: 27500 },
  { name: 'Power Slice 600X chaff cutter', cat: 'Equipment', mrp: 48000, price: 38000 },
];
const TABS = ['All', 'Diagnostics', 'Animal care', 'Equipment'];
const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

function Count({ to, label }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let n = 0;
      timer = setInterval(() => {
        n = Math.min(to, n + Math.ceil(to / 40));
        setValue(n);
        if (n === to) clearInterval(timer);
      }, 40);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [to]);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-bold text-brand-900">{value}+</p>
      <p className="text-sm font-semibold text-slate-600">{label}</p>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[640px] items-end overflow-hidden text-white">
      <style>{`
        @keyframes slideIn { from { opacity: 0; transform: translateX(-80px); } to { opacity: 1; transform: none; } }
        @keyframes zoomOut { from { transform: scale(1.15); } to { transform: scale(1); } }
        @keyframes grow { from { width: 0; } to { width: 7rem; } }
        .in { animation: slideIn .9s cubic-bezier(.2,.7,.2,1) both; }
        .zoom { animation: zoomOut 8s ease-out both; }
        .line { animation: grow 1s ease-out 1.2s both; }
        @media (prefers-reduced-motion: reduce) { .in, .zoom, .line { animation: none; } }
      `}</style>
      <img src="/images/slides/herd.jpg" alt="A herd of dairy cows on a farm" className="zoom absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

      <div className="container-page py-12">
        <div className="max-w-2xl">
          <span className="line mb-5 block h-1.5 w-28 rounded-full bg-emerald-400" />
          <h1 className="in font-display text-4xl font-bold leading-tight lg:text-6xl">
            Science that cares for every herd
          </h1>
          <p className="in [animation-delay:.25s] mt-5 text-xl font-semibold text-emerald-300">
            Chimertech brings smart dairy health technology from the laboratory to the farm gate.
          </p>
          <p className="in [animation-delay:.45s] mt-4 text-lg leading-relaxed text-emerald-50">
            Founded in Chennai in 2021, we combine veterinary science, biotechnology and
            bioelectronics to help farmers spot health problems early, protect their cattle and
            strengthen their livelihoods.
          </p>
          <p className="in [animation-delay:.65s] mt-3 text-lg leading-relaxed text-emerald-50">
            From rapid test kits to herbal udder care and milking equipment, our solutions are
            designed to be affordable, practical and easy to use.
          </p>
          <div className="in [animation-delay:.85s] mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-emerald-950 hover:bg-emerald-100">
              Explore products <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="rounded-full border border-white/60 px-7 py-3 font-bold hover:bg-white/10">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const SLIDES = [
  ['pashu.jpg', 'Launching Pashu Central, a one-stop ecosystem for livestock'],
  ['herd.jpg', 'Healthier herds, stronger dairy farms'],
  ['office.jpg', 'Our team at Chimertech'],
];

function Slideshow() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % SLIDES.length), 5000);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className="relative mx-auto h-[520px] max-w-5xl overflow-hidden rounded-3xl bg-slate-900 shadow-2xl">
      {SLIDES.map(([file, caption], i) => (
        <figure key={file} aria-hidden={i !== index} className={`absolute inset-0 transition duration-1000 ${i === index ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}>
          <img src={`/images/slides/${file}`} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl" />
          <img src={`/images/slides/${file}`} alt={caption} className="relative h-full w-full object-contain pb-16" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-5 text-center font-semibold text-white">{caption}</figcaption>
        </figure>
      ))}
      {[[-1, '‹', 'Previous', 'left-3'], [1, '›', 'Next', 'right-3']].map(([step, sign, label, side]) => (
        <button key={label} type="button" aria-label={`${label} photo`} onClick={() => setIndex((index + step + SLIDES.length) % SLIDES.length)} className={`absolute top-1/2 ${side} h-11 w-11 rounded-full bg-black/50 text-2xl text-white hover:bg-black/70`}>
          {sign}
        </button>
      ))}
    </div>
  );
}

// A cow walks in, stops to feed her calf, then they walk on together
const PHASES = [100, 6000, 6000, 6000]; // start, walk in, feed, walk out (ms)

function CowAndCalf() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setPhase((phase + 1) % PHASES.length), PHASES[phase]);
    return () => clearTimeout(timer);
  }, [phase]);

  const feeding = phase === 2;
  const left = ['100%', 'calc(50% - 250px)', 'calc(50% - 250px)', '-520px'][phase];

  // Each pair of legs swings from its top while walking
  const legs = (xs, top, width) => xs.map((x, i) => (
    <line key={x} className={feeding ? '' : 'step'} style={{ animationDelay: i % 2 ? '-0.5s' : '0s' }} x1={x} y1={top} x2={x} y2="282" strokeWidth={width} strokeLinecap="round" />
  ));

  return (
    <div role="img" aria-label="A cow walking with her calf and stopping to feed it" className="relative h-80 overflow-hidden bg-gradient-to-b from-sky-200 to-amber-50">
      <style>{`
        @keyframes step { from { transform: rotate(12deg); } to { transform: rotate(-12deg); } }
        @keyframes suckle { to { transform: rotate(-7deg); } }
        @keyframes wag { from { transform: rotate(-10deg); } to { transform: rotate(14deg); } }
        @keyframes nod { to { transform: rotate(-5deg); } }
        .step { transform-box: fill-box; transform-origin: top; animation: step .5s ease-in-out infinite alternate; }
        .calf { transition: transform .8s ease-in-out; }
        .suckle { transform-origin: 262px 240px; animation: suckle .45s ease-in-out infinite alternate; }
        .wag { transform-origin: 388px 100px; animation: wag 1.2s ease-in-out infinite alternate; }
        .calfwag { transform-origin: 182px 232px; animation: wag .35s ease-in-out infinite alternate; }
        .nod { transform-origin: 150px 120px; animation: nod 2.5s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) {
          .step, .suckle, .wag, .calfwag, .nod { animation: none; }
          .walker { left: calc(50% - 250px) !important; transition: none !important; }
        }
      `}</style>
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-lime-500 to-green-700" />
      <div className="walker absolute bottom-3 h-72 w-[518px]" style={{ left, transition: phase === 0 ? 'none' : 'left 6s linear' }}>
        <svg viewBox="0 0 540 300" className="h-full w-full">

        {/* mother */}
        <g stroke="#8a5a3b" fill="#f5efe6" strokeWidth="1">
          <g stroke="#d9cbb8">{legs([160, 188, 352, 378], 170, 15)}</g>
          <path className="wag" d="M388 100 Q418 130 406 205" fill="none" strokeWidth="6" strokeLinecap="round" />
          <rect x="130" y="80" width="262" height="112" rx="52" />
          <g className="nod">
            <path d="M165 90 L96 100 L100 150 L165 165 Z" />
            <rect x="62" y="92" width="58" height="72" rx="26" transform="rotate(25 91 128)" />
            <path d="M92 92 L84 70 M114 100 L126 80" stroke="#d6a35c" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="122" cy="108" rx="19" ry="8" fill="#3b2314" stroke="none" />
            <ellipse cx="73" cy="152" rx="21" ry="15" fill="#e8a7a0" stroke="none" />
            <circle cx="89" cy="115" r="4" fill="#1f130b" stroke="none" />
          </g>
          <path d="M212 82 q55 8 40 52 q-35 30 -62 -6 q-5 -30 22 -46 M322 90 q45 0 52 36 q-18 34 -48 12 q-22 -26 -4 -48" fill="#7c3f1d" stroke="none" />
          <ellipse cx="315" cy="190" rx="34" ry="20" fill="#e8a7a0" stroke="none" />
          <path d="M305 204 v10 M327 204 v10" stroke="#d98880" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* calf */}
        <g className="calf" stroke="#c8773d" fill="#c8773d" style={{ transform: feeding ? 'translate(0, 0) scaleX(1)' : 'translate(710px, 0) scaleX(-1)' }}>
          {legs([194, 212, 248, 264], 252, 9)}
          <path className="calfwag" d="M184 232 Q166 244 170 262" fill="none" strokeWidth="5" strokeLinecap="round" />
          <rect x="180" y="224" width="94" height="42" rx="21" />
          <g className={feeding ? 'suckle' : ''}>
            <path d="M250 232 L282 214 L294 232 L268 256 Z" />
            <ellipse cx="290" cy="222" rx="20" ry="12" transform="rotate(-35 290 222)" />
            <ellipse cx="277" cy="220" rx="6" ry="13" transform="rotate(-50 277 220)" />
            <circle cx="291" cy="217" r="2.5" fill="#1f130b" stroke="none" />
          </g>
          <ellipse cx="212" cy="240" rx="15" ry="11" fill="#f5efe6" stroke="none" />
        </g>
      </svg>
      </div>
    </div>
  );
}

function Moments() {
  return (
    <section className="bg-brand-50 px-4 py-10 text-center">
      <h2 className="font-display text-3xl font-bold text-slate-900">Life at Chimertech</h2>
      <div className="mt-6">
        <Slideshow />
      </div>
    </section>
  );
}

export default function Home() {
  const [tab, setTab] = useState('All');

  return (
    <div>
      <style>{`
        @keyframes rise { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: none; } }
        @keyframes slide { to { transform: translateX(-50%); } }
        .rise { animation: rise .8s ease-out both; }
        .slide { animation: slide 30s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .rise, .slide { animation: none; } }
      `}</style>

      <Hero />
      <Moments />
      <CowAndCalf />

      <section className="bg-white py-8">
        <div className="container-page grid grid-cols-2 gap-6">
          <Count to={150} label="Products" />
          <Count to={10} label="Countries with worldwide delivery" />
        </div>
      </section>

      <section className="bg-brand-50 py-10">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map(([Icon, title, text, color]) => (
            <div key={title} className={`group rounded-3xl bg-gradient-to-br p-6 text-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl ${color}`}>
              <Icon className="h-10 w-10 transition group-hover:scale-125" />
              <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
              <p className="mt-2 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="container-page">
          <h2 className="text-center font-display text-3xl font-bold text-slate-900">Featured products</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {TABS.map((t) => (
              <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm font-semibold ${tab === t ? 'bg-brand-900 text-white' : 'bg-brand-50 text-brand-900'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.filter((p) => tab === 'All' || p.cat === tab).map((p) => (
              <article key={p.name} className="rise group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition hover:shadow-xl">
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-brand-50">
                  {p.img ? (
                    <img src={IMG + p.img} alt={p.name} className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-110" />
                  ) : (
                    <Milk className="h-16 w-16 text-brand-800" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white">
                    {Math.round((1 - p.price / p.mrp) * 100)}% off
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="flex-1 font-display font-bold text-slate-900">{p.name}</h3>
                  <p className="mt-2">
                    <span className="text-lg font-bold text-brand-900">{rupees(p.price)}</span>{' '}
                    <s className="text-sm text-slate-500">{rupees(p.mrp)}</s>
                  </p>
                  <p className="text-xs text-slate-500">Excluding sales tax</p>
                  <Link to="/contact" className="mt-3 rounded-full bg-brand-900 py-2 text-center text-sm font-semibold text-white hover:bg-brand-800">
                    Enquire now
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {CLIENTS.length > 0 && (
        <section className="overflow-hidden bg-white py-8">
          <h2 className="text-center font-display text-3xl font-bold text-slate-900">Our clients</h2>
          <div className="slide mt-6 flex w-max">
            {[...CLIENTS, ...CLIENTS].map((file, i) => (
              <img key={i} src={`/images/clients/${file}`} alt="Client logo" className="mr-12 h-20 w-32 object-contain" />
            ))}
          </div>
        </section>
      )}

      <section className="bg-gradient-to-r from-emerald-900 to-teal-700 py-10 text-center text-white">
        <h2 className="font-display text-3xl font-bold">Need help with mastitis management?</h2>
        <Link to="/contact" className="mt-5 inline-block rounded-full bg-white px-7 py-3 font-bold text-emerald-900 transition hover:scale-105">
          Talk to our team
        </Link>
      </section>
    </div>
  );
}