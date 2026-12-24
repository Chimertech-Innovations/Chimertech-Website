import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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
  ['forge', 'Forge'],
  ['fort', 'FORT'],
  ['nabard', 'NABARD'],
  ['meity', 'MeitY Startup Hub'],
  ['sbi-foundation', 'SBI Foundation'],
  ['nativelead', 'Nativelead'],
  ['citi-lab', 'Social Innovation Lab by Citi'],
  ['hdfc-parivartan', 'HDFC Bank Parivartan'],
];

const VALUES = [
  ['Our mission', 'Create groundbreaking one-health sustainability innovations and make a positive impact for marginalized and working-class communities at an affordable price.'],
  ['Our vision', 'A future where early, antibiotic-responsible mastitis screening and precision veterinary care are standard on every dairy farm.'],
];
const AREAS = [
  ['Diagnostics', 'Quadmastest, PregKine and rapid test kits.'],
  ['Animal care', 'Herbal udder care such as Mastoveda and Fine Kine.'],
  ['Devices', 'Inline monitoring with iQ and NIRAMM.'],
  ['Services', 'PashuCentral, PashuPartner and PashuX.'],
];
const NAV = [['Overview', 'overview'], ['Mission', 'mission'], ['Leadership', 'leadership'], ['Journey', 'journey']];
const H = 'font-display text-3xl font-bold tracking-tight text-slate-900';
const FOCUS = [
  ['One-Health and AMR', 'Animal, human and environmental health are connected. Early screening supports responsible antibiotic use and helps reduce antimicrobial resistance (AMR).'],
  ['Research and development', 'We focus on rapid, non-invasive, point-of-care theragnostics that combine veterinary science, biotechnology and bioelectronics.'],
  ['Impact on dairy farmers', 'Affordable, easy-to-use tools help farmers detect health problems early, protect milk yield and strengthen their livelihoods.'],
];

function LogoGrid({ title, items, onSelect }) {
  return (
    <>
      <h2 className="mt-12 font-display text-3xl font-bold text-slate-900">{title}</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(([file, name]) => (
          <button
            key={file}
            type="button"
            aria-label={`Enlarge ${name} logo`}
            onClick={() => onSelect([file, name])}
            className="flex h-28 cursor-pointer items-center justify-center rounded-xl border border-brand-100 bg-white p-3 transition hover:shadow-md"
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
        className="w-full max-w-md rounded-3xl bg-white p-8 text-center transition duration-300 ease-out starting:scale-95 starting:opacity-0"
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

export default function About() {
  const [logo, setLogo] = useState(null);
  const page = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
        target.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'ease-out' });
        observer.unobserve(target);
      });
    }, { threshold: 0.1 });
    page.current.querySelectorAll('section h2').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={page} className="bg-white">
      <section className="relative isolate flex min-h-[420px] items-end py-12 text-white">
        <img src="/images/slides/team.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <div className="container-page max-w-4xl">
          <h1 className="font-display text-4xl font-bold tracking-tight lg:text-5xl">Engineering One-Health innovations from Chennai</h1>
          <p className="mt-4 text-lg text-emerald-50">Founded in 2021, Chimertech Private Limited develops accessible animal healthcare, diagnostics and dairy technology for farmers and veterinarians.</p>
        </div>
      </section>

      <nav aria-label="About sections" className="border-b border-slate-200">
        <div className="container-page flex gap-8 overflow-x-auto py-4">
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-sm font-semibold text-slate-600 hover:text-brand-900">{label}</a>
          ))}
        </div>
      </nav>

      <section id="overview" className="scroll-mt-24 py-20">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">Who we are</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">Chimertech was founded in Chennai in 2021. We bring pharma, diagnostics and veterinary experience together to make animal healthcare practical for the people who look after cattle every day.</p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">Our work spans point-of-care diagnostics, herbal care and a connected dairy ecosystem.</p>
            </div>
            <img src="/images/slides/team-talk.jpg" alt="A speaker addressing the Chimertech team" className="mx-auto max-h-[560px] w-auto max-w-full rounded-3xl" />
          </div>
          <dl className="mt-16 grid gap-8 border-y border-slate-200 py-8 sm:grid-cols-3">
            {STATS.map(([value, label]) => (
              <div key={value}>
                <dt className="font-display text-4xl font-bold text-brand-900">{value}</dt>
                <dd className="mt-1 text-slate-600">{label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">Our R&D story</h2>
            <div className="divide-y divide-slate-200">
              {FOCUS.map(([title, text]) => (
                <div key={title} className="py-6 first:pt-0">
                  <h3 className="font-display text-2xl font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="scroll-mt-24 bg-brand-950 py-20 text-white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2">
            {VALUES.map(([title, text]) => (
              <div key={title} className="border-l-4 border-emerald-400 pl-6">
                <h2 className="text-lg font-bold text-emerald-300">{title}</h2>
                <p className="mt-3 font-display text-2xl font-bold leading-snug">{text}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-16 font-display text-3xl font-bold">What we do</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS.map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white/10 p-6">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-emerald-100">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="leadership" className="bg-brand-50 py-12">
        <div className="container-page">
          <h2 className={H}>Leadership</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {LEADERS.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-xl bg-white">
                <img src={p.photo} alt={p.name} className="aspect-[4/5] w-full object-cover object-top" />
                <div className="p-4">
                  <h3 className="font-bold text-slate-900">{p.name}</h3>
                  <p className="text-sm font-semibold text-brand-800">{p.role}</p>
                  <p className="text-sm text-slate-600">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
          <h2 className={`${H} mt-12`}>Our team</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TEAM.map((m) => (
              <li key={m.name} className="rounded-xl bg-white p-4 text-center">
                <img src={m.photo} alt={m.name} className="mx-auto h-24 w-24 rounded-full object-cover object-top" />
                <h3 className="mt-3 text-sm font-bold text-slate-900">{m.name}</h3>
                <p className="text-xs font-semibold text-brand-800">{m.role}</p>
                <p className="mt-1 text-xs text-slate-500">{m.degree}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page">
          <h2 id="journey" className={`${H} scroll-mt-24`}>Our journey</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <li key={m.year} className="border-l-2 border-brand-800 pl-4">
                <p className="font-bold text-brand-800">{m.year}</p>
                <h3 className="mt-1 font-bold text-slate-900">{m.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{m.description}</p>
              </li>
            ))}
          </ol>

          <h2 className={`${H} mt-12`}>Awards and grants</h2>
          <p className="mt-6 rounded-xl bg-brand-950 p-5 font-bold text-white">GFT Startup Summit 2020: Veterinary Startup of the Year</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GRANTS.map((g) => (
              <li key={g} className="rounded-xl border border-brand-100 p-4 text-sm font-semibold text-slate-800">{g}</li>
            ))}
          </ul>

          <LogoGrid title="Academic collaborations" items={COLLABORATORS} onSelect={setLogo} />
          <LogoGrid title="Incubators and innovation partners" items={INCUBATORS} onSelect={setLogo} />
          {logo && <LogoPopup logo={logo} onClose={() => setLogo(null)} />}
        </div>
      </section>

      <section className="bg-brand-950 py-10 text-center text-white">
        <h2 className="font-display text-2xl font-bold">Partner with Chimertech</h2>
        <Link to="/contact" className="mt-4 inline-block rounded-md bg-white px-6 py-3 font-semibold text-brand-950">Contact us</Link>
      </section>
    </div>
  );
}