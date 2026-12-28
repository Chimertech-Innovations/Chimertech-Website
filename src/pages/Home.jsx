import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const S = '/images/slides/';
const P = '/images/products/';
const H = 'font-display text-3xl font-bold tracking-tight lg:text-5xl';
const BTN = 'inline-block rounded-full px-6 py-3 font-semibold';

// Set to true only after your team verifies these numbers
const SHOW_IMPACT = false;
const IMPACT = [['15,000+', 'Farmers reached'], ['120,000', 'Cattle reached'], ['15+', 'States'], ['12,950+', 'Registered iHerd users']];
const STATS = [['150+', 'Products'], ['10+', 'Countries delivered to'], ['40+', 'Years of collective expertise'], ['2021', 'Founded in Chennai']];
const WHY = [
  ['Built for the farm gate', 'Rapid, non-invasive and point-of-care solutions designed for everyday dairy conditions.'],
  ['Affordable and easy to use', 'Practical tools for farmers, veterinarians and dairy communities.'],
  ['Deep sector expertise', 'Over 40 years of collective leadership experience in pharma, diagnostics and veterinary fields.'],
  ['Research-led', 'Supported by national grants, incubators and academic collaborators.'],
];
const SOLUTIONS = ['Mastitis & udder health', 'Breeding & reproduction', 'Veterinary diagnostics', 'Nutrition & wellness', 'Dairy equipment', 'Smart farm technology'];
const PRODUCTS = [
  ['Quadmastest', 'Reagent-free detection of subclinical mastitis.', 'quadmastest pro.avif'],
  ['PregKine', 'Rapid bovine pregnancy testing.', 'pregkine.avif'],
  ['Mastoveda', 'Herbal care for udder health.', 'mastoveda.avif'],
];
const MORE = ['Inline QMT / iQ', 'CMT', 'Fine Kine', 'Estrus and insemination tools'];
const ECOSYSTEM = [['iHerd', 'Herd management app'], ['PashuCentral', 'Local livestock service network'], ['PashuPartner', 'On-farm services'], ['PashuX', 'AI-assisted cattle insights']];
const INNOVATION = ['NIRAMM', 'Bovibelt', 'RumenBot', 'Breedict', 'PashuX'];
const SERVE = ['Dairy farmers', 'Veterinarians', 'Dairy cooperatives', 'FPOs', 'Institutions', 'Distributors', 'Livestock entrepreneurs'];
const PARTNERS = [['icar', 'ICAR'], ['birac', 'BIRAC'], ['iit-kanpur-siic', 'SIIC, IIT Kanpur'], ['iit-ropar', 'IIT Ropar'], ['tanuvas', 'TANUVAS'], ['startup-india', 'Startup India']];
const AWARDS = [['bharat-award.jpg', 'Bharat Entrepreneurs Award 2025'], ['earthon-award.jpg', 'EarthON Seeds of Change Award'], ['pashu.jpg', 'Pashu Central launch']];

export default function Home() {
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
    <div ref={page} className="bg-white text-slate-900">
      <section className="relative isolate flex min-h-[600px] items-end py-16 text-white">
        <img src="/images/about-bg.jpg" alt="Dairy cows grazing" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_70%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 to-black/20" />
        <div className="container-page">
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight lg:text-7xl">Smarter livestock care. Better farming.</h1>
          <p className="mt-4 max-w-2xl text-lg">Science-led animal health products, precision dairy technology and intelligent farm solutions for healthier herds and better farmer livelihoods.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#solutions" className={`${BTN} bg-white text-brand-950`}>Explore Solutions</a>
            <a href="https://chimertech.shop" className={`${BTN} border border-white`}>Shop Products</a>
          </div>
        </div>
      </section>

      <section className="container-page grid items-center gap-12 py-20 lg:grid-cols-2">
        <p className="font-display text-2xl font-bold leading-snug lg:text-3xl">Founded in 2021, Chimertech combines biotechnology, veterinary science, electronics, AI and field support to make innovative livestock-health solutions accessible to farmers.</p>
        <img src={S + 'team.jpg'} alt="The Chimertech team" className="w-full rounded-3xl" />
      </section>

      <div className="container-page pb-12">
        <dl className="grid grid-cols-2 gap-6 rounded-2xl bg-white p-8 shadow-xl lg:grid-cols-4">
          {STATS.map(([value, label]) => (
            <div key={label}>
              <dt className="font-display text-4xl font-bold text-brand-900">{value}</dt>
              <dd className="text-slate-600">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {SHOW_IMPACT && (
        <dl className="container-page grid grid-cols-2 gap-8 pb-20 lg:grid-cols-4">
          {IMPACT.map(([value, label]) => (
            <div key={label} className="border-t-2 border-brand-900 pt-4">
              <dt className="font-display text-4xl font-bold text-brand-900">{value}</dt>
              <dd className="text-slate-600">{label}</dd>
            </div>
          ))}
        </dl>
      )}

      <section id="solutions" className="bg-brand-50 py-20">
        <div className="container-page">
          <h2 className={H}>Our solutions</h2>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {SOLUTIONS.map((name) => (
              <li key={name} className="border-t border-brand-900/20 py-5 font-display text-2xl font-bold">{name}</li>
            ))}
          </ul>
          <h2 className={`${H} mt-20`}>Featured products</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRODUCTS.map(([name, text, img]) => (
              <a key={name} href="https://chimertech.shop" className="rounded-3xl bg-white p-6">
                <img src={P + img} alt={name} className="h-56 w-full object-contain" />
                <h3 className="mt-4 text-xl font-bold">{name}</h3>
                <p className="text-slate-600">{text}</p>
              </a>
            ))}
          </div>
          <p className="mt-6 text-slate-600">Also in our range: {MORE.join(', ')}.</p>
        </div>
      </section>

      <section id="technology" className="bg-brand-950 py-20 text-white">
        <div className="container-page">
          <h2 className={H}>One connected livestock ecosystem</h2>
          <ol className="mt-12 grid gap-8 border-t border-white/25 pt-8 md:grid-cols-4">
            {ECOSYSTEM.map(([name, text]) => (
              <li key={name}>
                <h3 className="font-display text-2xl font-bold">{name}</h3>
                <p className="mt-2 text-emerald-100">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <h2 className={H}>Our innovation</h2>
          <p className="mt-4 text-lg text-slate-600">Smart devices and research projects. Some are still in pilot or R&amp;D, so contact us about availability.</p>
          <ul className="mt-6 divide-y divide-slate-200">
            {INNOVATION.map((name) => <li key={name} className="py-3 text-xl font-bold">{name}</li>)}
          </ul>
        </div>
        <div>
          <h2 className={H}>Who we serve</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {SERVE.map((name) => <li key={name} className="rounded-full border border-brand-900 px-5 py-2 font-semibold">{name}</li>)}
          </ul>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_2fr]">
        <h2 className={`${H} self-start lg:sticky lg:top-32`}>Why choose Chimertech</h2>
        <ul className="divide-y divide-slate-200">
          {WHY.map(([title, text]) => (
            <li key={title} className="py-5">
              <h3 className="font-display text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-lg text-slate-600">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-50 py-20">
        <div className="container-page">
          <h2 className={H}>Trusted by our community</h2>
          <div className="mt-10 grid items-start gap-6 md:grid-cols-3">
            {AWARDS.map(([file, caption]) => (
              <figure key={file}>
                <img src={S + file} alt={caption} className="w-full rounded-2xl" />
                <figcaption className="mt-3 text-slate-600">{caption}</figcaption>
              </figure>
            ))}
          </div>
          <ul className="mt-12 grid grid-cols-3 items-center gap-6 lg:grid-cols-6">
            {PARTNERS.map(([file, name]) => (
              <li key={file}><img src={`/images/logos/${file}.png`} alt={name} className="mx-auto h-16 w-full object-contain" /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-950 py-20 text-center text-white">
        <div className="container-page">
          <h2 className={H}>Work with Chimertech</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://chimertech.shop" className={`${BTN} bg-white text-brand-950`}>Shop</a>
            <a href="https://play.google.com/store/apps/details?id=com.chimertech.iherd" target="_blank" rel="noreferrer" className={`${BTN} border border-white`}>Download iHerd</a>
            <Link to="/contact" className={`${BTN} border border-white`}>Request a Demo</Link>
            <Link to="/contact" className={`${BTN} border border-white`}>Partner With Us</Link>
          </div>
          <p className="mt-6">Contact sales: <a href="mailto:sales@chimertech.com" className="underline">sales@chimertech.com</a></p>
        </div>
      </section>
    </div>
  );
}