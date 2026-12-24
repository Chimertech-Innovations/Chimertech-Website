import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const P = '/images/products/';
const H = 'font-display text-3xl font-bold tracking-tight text-slate-900';
const WHY = [
  ['Built for the farm gate', 'Rapid, non-invasive and point-of-care solutions designed for everyday dairy conditions.'],
  ['Affordable and easy to use', 'Practical tools for farmers, veterinarians and dairy communities.'],
  ['Deep sector expertise', 'Over 40 years of collective leadership experience in pharma, diagnostics and veterinary fields.'],
  ['Research-led', 'Supported by national grants, incubators and academic collaborators.'],
];
const TECH = [
  ['Quadmastest', 'Reagent-free detection of subclinical mastitis.'],
  ['PashuCentral', 'A one-stop ecosystem for livestock products and services.'],
  ['PashuPartner', 'The partner arm of our connected dairy ecosystem.'],
  ['PashuX', 'AI intelligence for dairy health.'],
];
const STATS = [['150+', 'Products'], ['10+', 'Countries delivered to'], ['40+', 'Years of collective expertise'], ['2021', 'Founded in Chennai']];
const PRODUCTS = [
  ['Quadmastest Pro', 'Mastitis screening with a portable wireless printer.', 'quadmastest pro.avif'],
  ['PregKine', 'Rapid bovine pregnancy test kit.', 'pregkine.avif'],
  ['Mastoveda', 'Herbal care for udder health.', 'mastoveda.avif'],
];
const PARTNERS = [['icar', 'ICAR'], ['birac', 'BIRAC'], ['iit-kanpur-siic', 'SIIC, IIT Kanpur'], ['iit-ropar', 'IIT Ropar'], ['tanuvas', 'TANUVAS'], ['startup-india', 'Startup India']];

// Photos live in public/images/slides
const SLIDES = [
  ['pashu.jpg', 'The launch of Pashu Central'],
  ['team.jpg', 'The Chimertech team at the office'],
  ['pashu-bag.jpg', 'A Pashu Central bag being presented at the Chimertech office'],
  ['team-talk.jpg', 'A speaker addressing the Chimertech team'],
  ['bharat-award.jpg', 'Dr. Ragul Paramasivam honoured with the Bharat Entrepreneurs Award 2025'],
  ['earthon-award.jpg', 'Chimertech receiving the EarthON Seeds of Change Award at IIT Ropar’s bootcamp'],
];

function Slideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), 4000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative h-[520px] overflow-hidden rounded-xl bg-brand-950">
        {SLIDES.map(([file, alt], i) => (
          <img
            key={file}
            src={`/images/slides/${file}`}
            alt={alt}
            aria-hidden={i !== active}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-2">
        {SLIDES.map(([file], i) => (
          <button
            key={file}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-3 w-3 cursor-pointer rounded-full ${i === active ? 'bg-brand-900' : 'bg-slate-300'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white">
      {/* Short text at the bottom keeps the herd clearly visible */}
      <section className="relative isolate flex h-[calc(100vh-6rem)] min-h-[520px] items-end text-white">
        <img src="/images/slides/herd.jpg" alt="Dairy cows on a green farm" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_65%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="container-page flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight lg:text-6xl">Healthier herds, stronger farms.</h1>
            <p className="mt-3 text-lg">Smart diagnostics and care for India’s dairy farmers.</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <a href="#technology" className="rounded-md bg-white px-6 py-3 font-semibold text-brand-950">Our technology</a>
            <Link to="/contact" className="rounded-md border border-white px-6 py-3 font-semibold">Contact us</Link>
          </div>
        </div>
      </section>

      <section aria-label="Impact" className="bg-brand-950 py-8 text-white">
        <dl className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map(([value, label]) => (
            <div key={label}>
              <dt className="font-display text-3xl font-bold">{value}</dt>
              <dd className="text-sm text-emerald-100">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-14">
        <div className="container-page">
          <h2 className={H}>Why choose Chimertech</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(([title, text]) => (
              <div key={title} className="border-t-2 border-brand-800 pt-4">
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="technology" className="bg-brand-50 py-8">
        <div className="container-page grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 className={`${H} lg:text-4xl`}>Technology and phygital ecosystem</h2>
            <ul className="mt-4 divide-y divide-brand-100">
              {TECH.map(([name, text]) => (
                <li key={name} className="py-3">
                  <h3 className="text-lg font-bold text-brand-900">{name}</h3>
                  <p className="text-base text-slate-600">{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <Slideshow />
        </div>
      </section>

      <section className="py-14">
        <div className="container-page">
          <h2 className={H}>Product highlights</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PRODUCTS.map(([name, text, img]) => (
              <article key={name} className="rounded-xl border border-brand-100 p-5">
                <img src={P + img} alt={name} className="h-48 w-full object-contain" />
                <h3 className="mt-4 font-bold text-slate-900">{name}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
                <div className="mt-4 flex gap-4 text-sm font-semibold text-brand-800">
                  <Link to="/products">View details</Link>
                  <Link to="/contact">Enquire</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-brand-100 py-10">
        <div className="container-page">
          <h2 className="text-center font-bold text-slate-700">Our incubators and partners</h2>
          <ul className="mt-6 grid grid-cols-3 items-center gap-6 lg:grid-cols-6">
            {PARTNERS.map(([file, name]) => (
              <li key={file}><img src={`/images/logos/${file}.png`} alt={name} className="mx-auto h-16 w-full object-contain" /></li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}