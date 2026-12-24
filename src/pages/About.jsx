import { Link } from 'react-router-dom';
import { Award, Compass, Eye, ArrowRight } from 'lucide-react';
import { MILESTONES } from '../data/company';

const PHOTOS = {
  hero: '/images/about/hero.jpg',
  story: '/images/about/story.jpg',
  ragul: '/images/about/ragul.jpg',
  siddarth: '/images/about/siddarth.jpg',
  adi: '/images/about/adi.jpg',
  bhavadharani: '/images/about/bhavadharani.jpg',
  veeramani: '/images/about/veeramani.jpg',
  aishwarya: '/images/about/aishwarya.jpg',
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
  ['Bhavadharani Prabhu', PHOTOS.bhavadharani],
  ['Veeramani Veerappan', PHOTOS.veeramani],
  ['Aishwarya Jayachandran', PHOTOS.aishwarya],
  ['Abdul Rizwan'], ['Miriam Prithika Samson'], ['Rohit'], ['Nisha E'], ['Simpson J'],
  ['Silambarasan S'], ['Praveena Raja'], ['Vishwanath G'], ['Kaviyadharshini S'],
  ['Shapna Palani'], ['Visali Perumal'], ['Praveen K'], ['Revathi N'],
];

const GRANTS = [
  'DBT – BIRAC', 'DST – NIDHI PRAYAS', 'NSTEDB – Seed Fund', 'ICAR – IARI RKVY RAFTAAR',
  'EDII – TN-IVP Voucher B', 'HDFC Startup Grant Parivartan',
  'CITI Bank Social Innovation Lab 2.0', 'SBI Foundation AMR Challenge',
];

const PARTNERS = [
  'EDII', 'BIRAC', 'BioNEST', 'a-IDEA', 'StartupTN', 'TANUVAS', 'MADEIT IIT', 'PUSA KRISHI',
  'C-CAMP', 'Startup India', 'FICCI', 'FACE', 'CII', 'VIT', 'Social Alpha', 'PedalStart',
  'Villgro', 'Wadhwani Foundation', 'AWaDH', 'SIIC', 'iTNT', 'Forge',
];

const H2 = 'font-display text-3xl font-bold text-slate-900';

const initials = (name) => name.split(' ').slice(0, 2).map((w) => w[0]).join('');

export default function About() {
  return (
    <div>
      <section className="section-pad bg-brand-50">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="font-display text-4xl font-bold text-brand-950 lg:text-5xl">
              Engineering One-Health Innovations from Chennai.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              Chimertech Private Limited advances animal healthcare, veterinary science,
              biotechnology and smart point-of-care diagnostics, turning laboratory precision into
              practical, farmer-friendly solutions.
            </p>
            <a href="#leadership" className="mt-6 inline-block rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800">
              Meet leadership
            </a>
          </div>
          <img src={PHOTOS.hero} alt="Dairy cattle and modern veterinary care" className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <img src={PHOTOS.story} alt="Chimertech diagnostics laboratory" className="aspect-[4/5] w-full rounded-3xl object-cover" />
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

      <section className="section-pad bg-brand-50">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-brand-950 p-8 text-white">
            <Compass className="h-7 w-7 text-emerald-300" />
            <h2 className="mt-4 font-display text-2xl font-bold">Our mission</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Create groundbreaking one-health sustainability innovations and make a positive impact
              for the marginalized and working-class communities at their affordable price.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-8">
            <Eye className="h-7 w-7 text-brand-800" />
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">Our vision</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">
              A future where early, antibiotic-responsible mastitis screening and precision
              veterinary care are standard on every dairy farm, strengthening farmer livelihoods and
              animal welfare together.
            </p>
          </div>
        </div>
      </section>

      <section id="leadership" className="section-pad">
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

          <h2 className={`${H2} mt-16`}>
            
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {TEAM.map(([name, photo]) => (
              <div key={name} className="overflow-hidden rounded-2xl border border-brand-100 bg-white">
                {photo ? (
                  <img src={photo} alt={name} className="aspect-[4/5] w-full object-cover object-top" />
                ) : (
                  <div aria-hidden="true" className="flex aspect-[4/5] items-center justify-center bg-brand-100 font-display text-3xl font-bold text-brand-900">
                    {initials(name)}
                  </div>
                )}
                <p className="p-4 font-display font-bold text-slate-900">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-50">
        <div className="container-page">
          <h2 className={H2}>Our journey</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <div key={m.year} className="rounded-2xl bg-white p-6">
                <p className="font-display font-bold text-brand-800">{m.year}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{m.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <h2 className={H2}>Awards and recognitions</h2>
          <p className="mt-6 flex items-center gap-3 rounded-2xl bg-brand-100 p-6 font-display text-xl font-bold text-brand-900">
            <Award className="h-7 w-7 shrink-0" />
            GFT Startup Summit 2020: Veterinary Startup of the Year
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GRANTS.map((g) => (
              <li key={g} className="rounded-xl border border-brand-100 bg-white p-5 font-semibold text-slate-900">{g}</li>
            ))}
          </ul>

          <h2 className={`${H2} mt-16`}>Incubation and innovation partners</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((p) => (
              <li key={p} className="flex items-center justify-center rounded-xl bg-brand-50 p-5 text-center font-display font-bold text-brand-900">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-brand-950 text-center text-white">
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