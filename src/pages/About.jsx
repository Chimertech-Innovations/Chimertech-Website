import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// Set to true only after your team verifies the screening figures and dates
const SHOW_FIELD = false;
const MILESTONES = [['2021', 'Incorporation and mastitis focus'], ['2022–23', 'Field development and product launch activities'], ['2024', 'Commercial expansion'], ['2025–26', 'Connected dairy and Pashu ecosystem']];
const PURPOSE = [
  ['Our vision', 'To become a farmer-centric leader in animal health and precision dairy technology, enabling healthier herds and more sustainable farming.'],
  ['Our mission', 'Develop affordable, accessible and scientifically grounded products, diagnostics, digital intelligence and field services for farmers and veterinary professionals.'],
];
const NAV = [['Overview', 'overview'], ['Mission', 'mission'], ['Leadership', 'leadership'], ['Journey', 'journey']];
const AREAS = [
  ['Diagnostics', 'Quadmastest, PregKine and rapid test kits.'],
  ['Animal care', 'Herbal udder care such as Mastoveda and Fine Kine.'],
  ['Devices', 'Inline monitoring with iQ and NIRAMM.'],
  ['Services', 'PashuCentral, PashuPartner and PashuX.'],
];
const RESEARCH = ['Point-of-care diagnostics', 'Smart dairy sensors', 'Milk intelligence', 'Responsible antimicrobial use', 'Enteric methane research'];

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

const H = 'font-display text-3xl font-bold tracking-tight text-slate-900';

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
          <h1 className="font-display text-4xl font-bold tracking-tight lg:text-5xl">Better animal health. Better livelihoods.</h1>
          <p className="mt-4 text-lg text-emerald-50">Chimertech is a science-led livestock-health and dairy-technology company working towards One Health sustainability.</p>
        </div>
      </section>

      <nav aria-label="About sections" className="border-b border-slate-200">
        <div className="container-page flex gap-8 overflow-x-auto py-4">
          {NAV.map(([label, id]) => <a key={id} href={`#${id}`} className="text-sm font-semibold text-slate-600">{label}</a>)}
        </div>
      </nav>

      <section id="overview" className="container-page scroll-mt-24 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className={H}>Who we are</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">Chimertech Private Limited was incorporated on 6 December 2021 in India. We bring together research, animal health, biotechnology, engineering and digital technology to build practical solutions for livestock communities.</p>
          </div>
          <img src="/images/slides/team-talk.jpg" alt="A speaker addressing the Chimertech team" className="mx-auto max-h-[520px] rounded-3xl" />
        </div>
        <div id="mission" className="mt-20 grid scroll-mt-24 gap-10 md:grid-cols-2">
          {PURPOSE.map(([title, text]) => (
            <div key={title} className="border-t-2 border-brand-900 pt-5">
              <h2 className={H}>{title}</h2>
              <p className="mt-3 text-lg text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-50 py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className={H}>Research &amp; One Health</h2>
            <p className="mt-4 text-lg text-slate-600">Animal, human and environmental health are connected. Finding disease early in cattle supports responsible antimicrobial use, and methane research looks at the environmental side of dairying.</p>
          </div>
          <ul className="divide-y divide-brand-900/20">
            {RESEARCH.map((name) => <li key={name} className="py-4 text-xl font-bold">{name}</li>)}
          </ul>
        </div>
      </section>

      <section className="container-page py-20">
        <h2 className={H}>What we do</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map(([title, text]) => (
            <div key={title} className="border-t-2 border-brand-900 pt-4">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {SHOW_FIELD && (
        <section className="container-page py-20">
          <h2 className={H}>Our field impact</h2>
          <p className="mt-4 text-lg text-slate-600">A village screening project reached 521 farmers across 11 villages, with 1,702 cattle screened.</p>
        </section>
      )}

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
            {MILESTONES.map(([year, text]) => (
              <li key={year} className="border-l-2 border-brand-800 pl-4">
                <p className="font-bold text-brand-800">{year}</p>
                <p className="mt-1 text-slate-900">{text}</p>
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

      <section className="bg-brand-950 py-16 text-white">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">Contact and corporate information</h2>
            <p className="mt-4">Chimertech Private Limited<br />CIN: U72900TN2021PTC148404<br />Tamil Nadu, India</p>
          </div>
          <div className="space-y-2">
            <p>Research: <a href="mailto:research@chimertech.com" className="underline">research@chimertech.com</a></p>
            <p>Sales: <a href="mailto:sales@chimertech.com" className="underline">sales@chimertech.com</a></p>
            <Link to="/contact" className="mt-4 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand-950">Partner with us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}