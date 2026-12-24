import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Compass, Eye, ArrowRight } from 'lucide-react';
import { MILESTONES } from '../data/company';

const P = '/images/products/';

const PHOTOS = {
  hero: P + 'hero.jpg',
  story: P + 'story.jpg',
  ragul: P + 'Dr.Ragul Paramasivam.jpg',
  siddarth: P + 'Siddarth Paramasivam.jpg',
  adi: P + 'Adi Narayanan.jpg',
  bhavadharani: P + 'Bhavadharani Prabhu.jpg',
  veeramani: P + 'Veeramani Veerappan.jpg',
  aishwarya: P + 'Aishwarya Jayachandra.jpg',
};

const STATS = [
  ['2021', 'Founded in Chennai, Tamil Nadu'],
  ['40+ years', 'Collective pharma, IVD and veterinary expertise'],
  ['One-Health', 'Non-invasive and point-of-care focus'],
];

const LEADERS = [
  { name: 'Dr. Ragul Paramasivam', role: 'Co-Founder & CEO', bio: 'M.Sc., Ph.D. in Immunology, Monash University, Australia', photo: PHOTOS.ragul },
  { name: 'Siddarth Paramasivam', role: 'Chief Technology Officer', bio: 'MS in Software Engineering', photo: PHOTOS.siddarth },
  { name: 'Adi Narayanan', role: 'Business Head', bio: 'B.Tech., PGD Banking', photo: PHOTOS.adi },
];

const TEAM = [
  { name: 'Bhavadharani Prabhu', degree: 'M.Tech., Ph.D. Biopharmaceutical Technology, PGDIPR, PGDM', role: 'Strategy Operation Manager & Head of Production', photo: P + 'Bhavadharani Prabhu.jpg' },
  { name: 'Veeramani Veerappan', degree: 'D.EEE., B.E. Electrical & Electronics Engg', role: 'Operation Execution Manager & Head of Electronics', photo: P + 'Veeramani Veerappan.jpg' },
  { name: 'Aishwarya Jayachandran', degree: 'B.Tech. Computer Science Engg', role: 'Application Developer', photo: P + 'Aishwarya Jayachandra.jpg' },
  { name: 'Abdul Rizwan', degree: '', role: 'Facility & Production Manager, Senior Electronics Engineer', photo: P + 'Abdul Rizwan.jpg' },
  { name: 'Miriam Prithika Samson', degree: 'B.Tech. Biotechnology', role: 'Research Associate', photo: P + 'Miriam Prithika Samson.jpg' },
  { name: 'Rohit', degree: 'M.Sc Biotechnology', role: 'Research Assistant', photo: P + 'Rohit.jpeg' },
  { name: 'Nisha E', degree: 'B.Tech Biotechnology', role: 'Quality Control Analyst', photo: P + 'Nisha E.jpg' },
  { name: 'Vishwanath G', degree: 'B.E. Electronics and Communication Engineering', role: 'Assistant Engineer', photo: P + 'Vishwanath G.jpg' },
  { name: 'Kaviyadharshini S', degree: 'B.Tech Information Technology', role: 'UI/UX Designer', photo: P + 'Kaviyadharshini.jpg' },
  { name: 'Visali Perumal', degree: 'Ph.D Management, M.B.A', role: 'Digital Marketing Specialist', photo: P + 'Visali Perumal.jpg' },
  { name: 'Shapna Palani', degree: 'B.Sc Computer Science', role: 'Graphic Designer', photo: P + 'Shapna Palani.jpg' },
  { name: 'Mamtha Kumaresan', degree: 'B.Com CA', role: 'Operation & Admin Associate', photo: P + 'Mamtha Kumaresan.jpg' },
  { name: 'Immanuel Dominic L', degree: 'B.Com General', role: 'Sales Associate', photo: P + 'Immanuel Dominic L.jpg' },
  { name: 'Praveen K', degree: 'MBA', role: 'Sales & Marketing Assistant', photo: P + 'Praveen K.jpg' },
  { name: 'Revathi N', degree: 'B.Sc Mathematics', role: 'Accounting & SCM Executive', photo: P + 'Revathi.jpg' },
  { name: 'Silambarasan S', degree: 'B.E. Computer Science', role: 'Software Development Engineer', photo: P + 'Silambarasan S.jpg' },
  { name: 'Simpson J', degree: 'MCA', role: 'Software Development Engineer', photo: P + 'Simpson J.jpg' },
  { name: 'Praveena Raja', degree: 'B.E. Electronics and Communication Engineering', role: 'Software Testing Engineer', photo: P + 'Praveena Raja.jpg' },
];

const GRANTS = [
  'DBT – BIRAC', 'DST – NIDHI PRAYAS', 'NSTEDB – Seed Fund', 'ICAR – IARI RKVY RAFTAAR',
  'EDII – TN-IVP Voucher B', 'HDFC Startup Grant Parivartan',
  'CITI Bank Social Innovation Lab 2.0', 'SBI Foundation AMR Challenge',
];

const COLLABORATORS = [
  ['tanuvas', 'TANUVAS'],
  ['monash', 'Monash University'],
  ['mekelle', 'Mekelle University'],
  ['upm', 'Universiti Putra Malaysia'],
  ['bits-pilani', 'BITS Pilani'],
  ['saveetha', 'Saveetha University'],
  ['vit', 'VIT'],
  ['palar', 'Palar Agricultural College'],
  ['tabuk', 'University of Tabuk'],
];

const INCUBATORS = [
  ['edii', 'EDII-TN'],
  ['birac', 'BIRAC'],
  ['bionest', 'Bio-NEST'],
  ['icar', 'ICAR'],
  ['startuptn', 'StartupTN'],
  ['tanuvas-vif', 'Veterinary Incubation Foundation, TANUVAS'],
  ['madeit', 'MaDeIT'],
  ['pusa-krishi', 'Pusa Krishi'],
  ['tbi-kec', 'TBI-KEC'],
  ['c-camp', 'C-CAMP'],
  ['naarm', 'NAARM'],
  ['a-idea', 'a-IDEA'],
  ['startup-india', 'Startup India'],
  ['ficci', 'FICCI'],
  ['face', 'FACE'],
  ['cii', 'CII'],
  ['social-alpha', 'Social Alpha'],
  ['pedalstart', 'PedalStart'],
  ['villgro', 'Villgro'],
  ['wadhwani', 'Wadhwani Foundation'],
  ['awadh', 'AWaDH'],
  ['iit-ropar', 'IIT Ropar'],
  ['iit-kanpur-siic', 'SIIC, IIT Kanpur'],
  ['itnt', 'iTNT Hub'],
  ['network', 'Partner organisation'],
  ['forge', 'Forge'],
  ['fort', 'FORT'],
  ['nabard', 'NABARD'],
  ['meity', 'MeitY Startup Hub'],
  ['sbi-foundation', 'SBI Foundation'],
  ['nativelead', 'Nativelead'],
  ['citi-lab', 'Social Innovation Lab by Citi'],
  ['hdfc-parivartan', 'HDFC Bank Parivartan'],
];

const H2 = 'font-display text-3xl font-bold text-slate-900';

function LogoGrid({ title, items, onSelect }) {
  return (
    <>
      <h2 className="mt-8 font-display text-3xl font-bold text-slate-900">{title}</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(([file, name]) => (
          <button
            key={file}
            type="button"
            aria-label={`Enlarge ${name} logo`}
            onClick={() => onSelect([file, name])}
            className="flex h-28 cursor-pointer items-center justify-center rounded-xl border border-brand-100 bg-white p-3 transition hover:scale-105 hover:shadow-md"
          >
            <img src={`/images/logos/${file}.png`} alt={name} className="max-h-full max-w-full object-contain" />
          </button>
        ))}
      </div>
    </>
  );
}

function LogoPopup({ logo: [file, name], onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={name}
      onClick={onClose}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-6 transition-opacity duration-300 starting:opacity-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-white p-8 text-center transition duration-300 ease-out starting:scale-50 starting:opacity-0"
      >
        <img src={`/images/logos/${file}.png`} alt={name} className="mx-auto max-h-72 w-full object-contain" />
        <p className="mt-4 font-display text-lg font-bold text-slate-900">{name}</p>
        <button autoFocus type="button" onClick={onClose} className="mt-4 rounded-full bg-brand-900 px-5 py-2 text-sm font-semibold text-white">
          Close
        </button>
      </div>
    </div>
  );
}

const CONFETTI = ['#059669', '#34d399', '#facc15', '#fb923c', '#f43f5e', '#38bdf8'];

function blast(x, y) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 90; i++) {
    const bit = document.createElement('span');
    bit.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:9px;height:14px;z-index:200;pointer-events:none;background:${CONFETTI[i % CONFETTI.length]};border-radius:${i % 3 ? '2px' : '50%'}`;
    document.body.appendChild(bit);
    const angle = Math.random() * Math.PI * 2;
    const power = 80 + Math.random() * 260;
    const dx = Math.cos(angle) * power;
    const dy = Math.sin(angle) * power;
    bit.animate(
      [
        { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(360deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${dx}px, ${dy + 180}px) rotate(720deg)`, opacity: 0 },
      ],
      { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)', fill: 'forwards' },
    ).onfinish = () => bit.remove();
  }
}

const CARD_COLORS = ['border-t-cyan-400', 'border-t-fuchsia-500', 'border-t-amber-400', 'border-t-emerald-500'];

function Awards() {
  const [award, setAward] = useState(null);
  const box = useRef(null);

  // Cards rise in one by one when the section scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      box.current.querySelectorAll('button').forEach((card, i) => {
        card.animate(
          [{ opacity: 0, transform: 'translateY(30px) scale(0.9)' }, { opacity: 1, transform: 'none' }],
          { duration: 500, delay: i * 100, easing: 'ease-out', fill: 'backwards' },
        );
      });
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const open = (title) => {
    setAward(title);
    blast(window.innerWidth / 2, window.innerHeight / 2);
  };

  return (
    <div ref={box} className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-fuchsia-800 to-orange-500 p-6 shadow-2xl lg:p-10">
      <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-72 w-72 animate-pulse rounded-full bg-cyan-400/50 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-20 right-0 -z-10 h-80 w-80 animate-pulse rounded-full bg-yellow-300/50 blur-3xl [animation-delay:1s]" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/3 -z-10 h-56 w-56 animate-pulse rounded-full bg-emerald-400/40 blur-3xl [animation-delay:500ms]" />
      <h2 className="font-display text-3xl font-bold text-white">Awards and recognitions</h2>
      <button type="button" onClick={() => open('GFT Startup Summit 2020: Veterinary Startup of the Year')} className="mt-6 flex w-full cursor-pointer items-center gap-3 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 p-6 text-left font-display text-xl font-bold text-slate-900 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
        <Award className="h-9 w-9 shrink-0 animate-bounce text-amber-800" />
        GFT Startup Summit 2020: Veterinary Startup of the Year
      </button>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GRANTS.map((g, i) => (
          <button key={g} type="button" onClick={() => open(g)} className={`group flex cursor-pointer items-center gap-3 rounded-xl border-t-4 ${CARD_COLORS[i % 4]} bg-white/95 p-5 text-left font-semibold text-slate-900 transition duration-300 hover:-translate-y-2 hover:shadow-xl`}>
            <Award className="h-7 w-7 shrink-0 text-amber-500 transition duration-300 group-hover:rotate-12 group-hover:scale-125" />
            {g}
          </button>
        ))}
      </div>

      {award && (
        <div role="dialog" aria-modal="true" aria-label={award} onClick={() => setAward(null)} onKeyDown={(e) => e.key === 'Escape' && setAward(null)} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-6 transition-opacity duration-300 starting:opacity-0">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-3xl bg-white p-8 text-center transition duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] starting:scale-0 starting:-rotate-12">
            <Award className="mx-auto h-24 w-24 text-amber-500" />
            <p className="mt-4 font-display text-2xl font-bold text-slate-900">{award}</p>
            <button autoFocus type="button" onClick={() => setAward(null)} className="mt-6 rounded-full bg-brand-900 px-5 py-2 text-sm font-semibold text-white">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Paste the links of your Instagram posts and reels here
const INSTA_POSTS = [
  'https://www.instagram.com/reel/DgxaH4sSZt3/',
  'https://www.instagram.com/reel/DgsESqbAZXj/',
  'https://www.instagram.com/reel/Dgrdpmlh2tk/',
  'https://www.instagram.com/reel/Dgepf0EPUvH/',
];
const INSTA_PROFILE = 'https://www.instagram.com/chimertech/';

function InstaShow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = INSTA_POSTS.length;
  const move = (step) => setIndex((i) => (i + step + total) % total);

  useEffect(() => {
    if (paused || total < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => clearInterval(timer);
  }, [paused, total]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="overflow-hidden rounded-3xl bg-gradient-to-br from-purple-700 via-pink-600 to-orange-400 p-5 text-center text-white shadow-2xl"
    >
      <p className="font-display text-xl font-bold">Chimertech on Instagram</p>

      <div className="relative mt-4 h-[560px]">
        {total === 0 && (
          <div className="flex h-full items-center justify-center text-7xl"><span className="animate-bounce">📸</span></div>
        )}
        {INSTA_POSTS.map((url, i) => {
          let offset = (i - index + total) % total;
          if (offset > total / 2) offset -= total;
          if (Math.abs(offset) > 1) return null;
          return (
            <iframe
              key={url}
              title={`Instagram post ${i + 1}`}
              src={`${url.split('?')[0].replace(/\/?$/, '/')}embed`}
              loading="lazy"
              className={`absolute left-1/2 top-0 h-full w-[78%] max-w-sm -translate-x-1/2 rounded-2xl bg-white transition-all duration-700 ${
                offset === 0
                  ? 'z-10 scale-100 opacity-100'
                  : `pointer-events-none scale-75 opacity-50 ${offset < 0 ? '-translate-x-[85%] -rotate-6' : '-translate-x-[15%] rotate-6'}`
              }`}
            />
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        {total > 1 && (
          <button type="button" aria-label="Previous post" onClick={() => move(-1)} className="h-10 w-10 rounded-full bg-white/25 text-xl hover:bg-white/40">‹</button>
        )}
        <a href={INSTA_PROFILE} target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-pink-700 transition hover:scale-105">
          Follow @chimertech
        </a>
        {total > 1 && (
          <button type="button" aria-label="Next post" onClick={() => move(1)} className="h-10 w-10 rounded-full bg-white/25 text-xl hover:bg-white/40">›</button>
        )}
      </div>
    </div>
  );
}

const PURPOSE = [
  {
    title: 'Our mission',
    Icon: Compass,
    moo: 'Moo! Affordable care for every farmer',
    style: 'bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-500 text-white',
    text: 'Create groundbreaking one-health sustainability innovations and make a positive impact for the marginalized and working-class communities at their affordable price.',
  },
  {
    title: 'Our vision',
    Icon: Eye,
    moo: 'Moo! Healthy herds, happy farms',
    style: 'bg-gradient-to-br from-amber-200 via-orange-100 to-rose-200 text-slate-900',
    text: 'A future where early, antibiotic-responsible mastitis screening and precision veterinary care are standard on every dairy farm, strengthening farmer livelihoods and animal welfare together.',
  },
];

function MissionVision() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [talking, setTalking] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShown(true);
    }, { threshold: 0.3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-brand-50 pb-14 pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-around">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className={`flex gap-1 transition duration-300 ${i % 2 ? '-translate-y-5' : ''} ${shown ? 'scale-100 opacity-30' : 'scale-[2] opacity-0'}`}
            style={{ transitionDelay: `${i * 200}ms` }}
          >
            <i className="h-7 w-3 -rotate-12 rounded-full bg-emerald-900" />
            <i className="h-7 w-3 rotate-12 rounded-full bg-emerald-900" />
          </span>
        ))}
      </div>

      <div className="container-page grid gap-x-8 gap-y-24 lg:grid-cols-2">
        {PURPOSE.map(({ title, Icon, moo, style, text }, i) => (
          <div
            key={title}
            onMouseEnter={() => setTalking(title)}
            onMouseLeave={() => setTalking(null)}
            onClick={() => setTalking(title)}
            className={`group relative transition duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${shown ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
            style={{ transitionDelay: `${i * 250}ms` }}
          >
            <span aria-hidden="true" className="absolute -top-14 right-10 text-7xl transition duration-500 group-hover:-translate-y-5 group-hover:-rotate-12">🐮</span>
            <span aria-hidden="true" className={`absolute -top-20 right-36 z-20 max-w-[55%] origin-bottom-right rounded-2xl rounded-br-none bg-white px-4 py-2 text-sm font-bold text-emerald-900 shadow-lg transition duration-300 ${talking === title ? 'scale-100' : 'scale-0'}`}>
              {moo}
            </span>

            <div className={`relative z-10 h-full overflow-hidden rounded-3xl p-8 shadow-xl transition duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl ${style}`}>
              <span aria-hidden="true" className="absolute -right-10 bottom-4 h-32 w-40 rotate-12 rounded-[60%_40%_55%_45%] bg-black/10 transition duration-700 group-hover:scale-150" />
              <span aria-hidden="true" className="absolute -bottom-8 left-1/3 h-20 w-28 -rotate-12 rounded-[45%_55%_40%_60%] bg-black/10 transition duration-700 group-hover:scale-150" />
              <Icon className="h-9 w-9 transition duration-500 group-hover:rotate-[360deg]" />
              <h2 className="mt-4 font-display text-2xl font-bold">{title}</h2>
              <p className="relative mt-3 text-lg leading-relaxed">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// A farmer leading a cow across the page
function FarmerWalk() {
  const leg = (x, y, h, color, delay = '0s', width = 9) => (
    <line className="leg" x1={x} y1={y} x2={x} y2={y + h} stroke={color} strokeWidth={width} strokeLinecap="round" style={{ animationDelay: delay }} />
  );

  return (
    <div aria-hidden="true" className="relative -mt-8 h-40 overflow-hidden bg-gradient-to-b from-transparent via-sky-100 to-sky-200">
      <style>{`
        @keyframes stroll { from { left: 100%; } to { left: -300px; } }
        @keyframes swing { from { transform: rotate(22deg); } to { transform: rotate(-22deg); } }
        .stroll { animation: stroll 18s linear infinite; }
        .leg { transform-box: fill-box; transform-origin: top; animation: swing 0.5s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .stroll, .leg { animation: none; } .stroll { left: 40%; } }
      `}</style>
      <span className="absolute right-12 top-10 h-14 w-14 rounded-full bg-amber-300 shadow-[0_0_40px_#fcd34d]" />
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-lime-500 to-green-700" />

      <svg viewBox="0 0 280 150" className="stroll absolute bottom-4 h-36 w-[269px]">
        {/* farmer */}
        {leg(42, 100, 38, '#1e3a8a')}
        {leg(52, 100, 38, '#1d4ed8', '-0.5s')}
        <rect x="32" y="58" width="30" height="48" rx="12" fill="#f97316" />
        <circle cx="46" cy="42" r="15" fill="#c68642" />
        <path d="M29 39 Q46 12 64 39 Z" fill="#dc2626" />
        <circle cx="39" cy="43" r="2" fill="#111" />
        <line x1="50" y1="68" x2="72" y2="86" stroke="#c68642" strokeWidth="7" strokeLinecap="round" />

        {/* rope */}
        <path d="M72 86 Q96 108 124 76" fill="none" stroke="#92400e" strokeWidth="3" />

        {/* cow */}
        {leg(154, 102, 36, '#e5e7eb', '-0.5s', 11)}
        {leg(172, 102, 36, '#f9fafb', '0s', 11)}
        {leg(218, 102, 36, '#e5e7eb', '0s', 11)}
        {leg(236, 102, 36, '#f9fafb', '-0.5s', 11)}
        <path d="M250 70 Q272 78 264 112" fill="none" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
        <rect x="140" y="58" width="114" height="54" rx="27" fill="#fff" stroke="#d1d5db" />
        <ellipse cx="188" cy="74" rx="20" ry="13" fill="#111827" />
        <ellipse cx="229" cy="94" rx="15" ry="12" fill="#111827" />
        <path d="M121 48 L115 34 M141 48 L147 34" stroke="#d6a35c" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="111" cy="58" rx="11" ry="6" fill="#111827" />
        <ellipse cx="150" cy="58" rx="11" ry="6" fill="#111827" />
        <rect x="114" y="45" width="34" height="42" rx="15" fill="#fff" stroke="#d1d5db" />
        <ellipse cx="128" cy="80" rx="17" ry="11" fill="#f9a8d4" />
        <circle cx="124" cy="62" r="3" fill="#111" />
        <circle cx="138" cy="62" r="3" fill="#111" />
      </svg>
    </div>
  );
}

const JOURNEY_COLORS = ['bg-emerald-600', 'bg-amber-500', 'bg-sky-600', 'bg-fuchsia-600'];

function Journey() {
  const list = useRef(null);

  // Each card pops up as it scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove('scale-50', 'opacity-0');
        observer.unobserve(target);
      });
    }, { threshold: 0.4 });
    list.current.querySelectorAll('[data-pop]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-brand-50 py-8">
      <div className="container-page">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900">Our journey</h2>

        <ol ref={list} className="relative mt-6 space-y-10">
          <span aria-hidden="true" className="absolute bottom-0 left-5 top-0 border-l-4 border-dashed border-emerald-300 md:left-1/2 md:-ml-0.5" />
          {MILESTONES.map((m, i) => (
            <li key={m.year} className={`relative flex pl-14 md:pl-0 ${i % 2 ? 'md:justify-end' : 'md:justify-start'}`}>
              <span aria-hidden="true" className={`absolute left-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full text-xl shadow-lg ring-4 ring-white md:left-1/2 md:-ml-[22px] ${JOURNEY_COLORS[i % 4]}`}>
                🐄
              </span>
              <div data-pop className="w-full scale-50 opacity-0 transition duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] md:w-[calc(50%-3rem)]">
                <div className="rounded-2xl bg-white p-6 shadow-md transition duration-300 hover:scale-105 hover:shadow-2xl">
                  <span className={`inline-block rounded-full px-4 py-1 text-sm font-bold text-white ${JOURNEY_COLORS[i % 4]}`}>{m.year}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const RINGS = [
  'from-amber-300 via-rose-500 to-fuchsia-500',
  'from-cyan-300 via-sky-500 to-indigo-500',
  'from-lime-300 via-emerald-500 to-teal-500',
  'from-yellow-300 via-orange-500 to-red-500',
];

function TeamGrid() {
  const list = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        target.animate(
          [{ opacity: 0, transform: 'translateY(50px) scale(0.7)' }, { opacity: 1, transform: 'none' }],
          { duration: 600, delay: i * 120, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', fill: 'backwards' },
        );
        observer.unobserve(target);
      });
    }, { threshold: 0.2 });
    list.current.querySelectorAll('li').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-8 rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 px-4 py-8 shadow-2xl lg:px-10">
      <h2 className="text-center font-display text-3xl font-bold text-white">Meet our team</h2>
      <ul ref={list} className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-12">
        {TEAM.map(({ name, degree, role, photo }, i) => (
          <li key={name} className="group w-36 text-center sm:w-52">
            <div className="relative mx-auto h-32 w-32 transition duration-300 group-hover:-translate-y-3 group-hover:scale-110 sm:h-44 sm:w-44">
              <span aria-hidden="true" className={`absolute inset-0 rounded-full bg-gradient-to-tr transition duration-700 group-hover:rotate-180 ${RINGS[i % 4]}`} />
              <img src={photo} alt={name} className="absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)] rounded-full bg-white object-cover object-top" />
            </div>
            <h3 className="mt-4 font-display font-bold text-white">{name}</h3>
            <p className="mt-1 text-sm font-semibold text-amber-300">{role}</p>
            <p className="mt-1 text-xs text-emerald-100">{degree}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const [logo, setLogo] = useState(null);

  return (
    <div>
      <section className="relative isolate flex min-h-[640px] items-center overflow-hidden text-white">
        <style>{`
          @keyframes pan { from { transform: scale(1); } to { transform: scale(1.12); } }
          @keyframes rise { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
          @keyframes walk { from { left: 100%; } to { left: -80px; } }
          @keyframes step { from { transform: translateY(0) rotate(-3deg); } to { transform: translateY(-6px) rotate(3deg); } }
          @keyframes float { 0% { opacity: 0; transform: translateY(0); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(-220px); } }
          .hero-bg { animation: pan 18s ease-in-out infinite alternate; }
          .rise { animation: rise 0.9s ease-out both; }
          .cow { position: absolute; bottom: 12px; animation: walk linear infinite backwards; }
          .cow span { display: block; animation: step 0.5s ease-in-out infinite alternate; }
          .drop { position: absolute; bottom: 80px; opacity: 0; animation: float 6s ease-in infinite; }
          @media (prefers-reduced-motion: reduce) {
            .hero-bg, .rise, .cow span { animation: none; }
            .cow, .drop { display: none; }
          }
        `}</style>
        <img src={PHOTOS.hero} alt="Dairy cattle grazing in a green field" className="hero-bg absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />

        <div className="container-page py-24">
          <div className="max-w-2xl">
            <h1 className="rise font-display text-4xl font-bold drop-shadow-lg lg:text-6xl">
              Engineering One-Health Innovations from Chennai.
            </h1>
            <p className="rise mt-5 text-lg leading-relaxed drop-shadow [animation-delay:0.3s]">
              Chimertech Private Limited advances animal healthcare, veterinary science,
              biotechnology and smart point-of-care diagnostics, turning laboratory precision into
              practical, farmer-friendly solutions.
            </p>
            <a href="#leadership" className="rise mt-8 inline-block rounded-full bg-amber-300 px-7 py-3 text-sm font-bold text-slate-900 shadow-lg hover:bg-amber-200 [animation-delay:0.6s]">
              Meet leadership
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {['8%', '30%', '55%', '72%', '90%'].map((left, i) => (
            <span key={left} className="drop text-2xl" style={{ left, animationDelay: `${i * 1.2}s` }}>
              {i % 2 ? '🌿' : '🥛'}
            </span>
          ))}
          {[0, 6, 13].map((delay, i) => (
            <div key={delay} className="cow" style={{ animationDuration: '22s', animationDelay: `${delay}s` }}>
              <span className={i === 1 ? 'text-4xl' : 'text-6xl'}>🐄</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-8">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <InstaShow />
          <div>
            <h2 className={H2}>Innovation driven by purpose</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Founded in 2021 in Chennai, Chimertech was established to deliver leading-edge
              technologies to the public and working communities through accessible, user-friendly
              solutions, particularly for farmers.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Built on over 40 years of collective leadership experience across pharmaceuticals,
              in-vitro diagnostics and veterinary sectors, we combine animal husbandry, veterinary
              science, bioelectronics, biotechnology and healthcare into sustainable practices.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Our research focuses on rapid, non-invasive, point-of-care theragnostics that help
              dairy farmers and vets detect livestock health issues early.
            </p>
            <div className="mt-8 grid gap-4 border-t border-brand-100 pt-6 sm:grid-cols-3">
              {STATS.map(([value, label]) => (
                <div key={value}>
                  <p className="font-display text-2xl font-bold text-brand-900">{value}</p>
                  <p className="text-sm text-slate-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FarmerWalk />
      <MissionVision />

      <section id="leadership" className="pb-0 pt-8">
        <div className="container-page">
          <h2 className={H2}>Leadership team</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {LEADERS.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-2xl border border-brand-100 bg-white">
                <img src={p.photo} alt={p.name} className="aspect-[4/5] w-full object-cover object-top" />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-slate-900">{p.name}</h3>
                  <p className="text-sm font-semibold text-brand-800">{p.role}</p>
                  <p className="mt-2 text-sm text-slate-600">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>

          <TeamGrid />
        </div>
      </section>

      <Journey />

      <section className="py-8">
        <div className="container-page">
          <Awards />

          <LogoGrid title="Academic collaborations" items={COLLABORATORS} onSelect={setLogo} />
          <LogoGrid title="Incubators and innovation partners" items={INCUBATORS} onSelect={setLogo} />
          {logo && <LogoPopup logo={logo} onClose={() => setLogo(null)} />}
        </div>
      </section>

      <section className="py-8 bg-brand-950 text-center text-white">
        <div className="container-page">
          <h2 className="font-display text-3xl font-bold">Let’s build a healthier future together</h2>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-950 hover:bg-brand-100">
            Contact us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}