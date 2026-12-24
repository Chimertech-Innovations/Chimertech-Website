import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const P = '/images/products/';
const WHY = [
  ['Built for the farm gate', 'Rapid, non-invasive and point-of-care solutions designed for everyday dairy conditions.'],
  ['Affordable and easy to use', 'Practical tools for farmers, veterinarians and dairy communities.'],
  ['Deep sector expertise', 'Over 40 years of collective leadership experience in pharma, diagnostics and veterinary fields.'],
  ['Research-led', 'Supported by national grants, incubators and academic collaborators.'],
];
const TECH = [
  ['PashuCentral', 'Village service network', 'Brings dairy technology, veterinary solutions, diagnostics, breeding support and digital farm management closer to farmers.'],
  ['PashuPartner', 'Doorstep support', 'Trained professionals provide on-farm testing, preventive care and practical recommendations.'],
  ['PashuX', 'AI-powered intelligence', 'Digital products that help farmers monitor animal health, manage farm operations and make better decisions.'],
  ['iHerd', 'Connected herd platform', 'Links diagnostic devices and field services, with results viewable by farmers and veterinarians.'],
];
const MORE = [
  ['NIRAMM', 'Inline health and milk quality monitoring.'],
  ['Inline Quadmastest (iQ)', 'Quarter-wise mastitis monitoring during milking.'],
  ['Fine Kine', 'Teat sealant for post-milking udder hygiene.'],
  ['MooFoam', 'Part of our herbal udder health range.'],
];
const FLOW = [
  ['Detect', 'Screen quarter-wise with Quadmastest, before signs are visible.'],
  ['Treat', 'Support recovery with Mastoveda, alongside veterinary advice.'],
  ['Prevent', 'Protect teats after milking with Fine Kine.'],
  ['Monitor', 'Follow herd health through our connected digital platform.'],
];
const SERVE = [
  ['Dairy farmers', 'Simple tools for early action on the farm.'],
  ['Veterinarians', 'Point-of-care results to support decisions in the field.'],
  ['Cooperatives', 'A practical way to look after milk quality at source.'],
  ['Rural entrepreneurs', 'PashuCentral franchise opportunities in local communities.'],
];
const STATS = [['150+', 'Products'], ['10+', 'Countries delivered to'], ['40+', 'Years of collective expertise'], ['2021', 'Founded in Chennai']];
const BIG = 'font-display text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl';
const SOLUTIONS = [
  ['Quadmastest Pro', 'Screen for mastitis at the point of care and print the result on a portable wireless printer.', 'quadmastest pro.avif'],
  ['PregKine', 'A rapid bovine pregnancy test kit that helps farmers plan breeding and care sooner.', 'pregkine.avif'],
  ['Mastoveda', 'Herbal care that supports everyday udder health.', 'mastoveda.avif'],
];
const STORIES = [
  ['pashu.jpg', 'The launch of Pashu Central'],
  ['pashu-bag.jpg', 'A Pashu Central bag presentation at our office'],
  ['bharat-award.jpg', 'Bharat Entrepreneurs Award 2025'],
  ['earthon-award.jpg', 'EarthON Seeds of Change Award'],
];
const PARTNERS = [['icar', 'ICAR'], ['birac', 'BIRAC'], ['iit-kanpur-siic', 'SIIC, IIT Kanpur'], ['iit-ropar', 'IIT Ropar'], ['tanuvas', 'TANUVAS'], ['startup-india', 'Startup India']];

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
    <div ref={page} className="bg-white">
      {/* Short text at the bottom keeps the herd clearly visible */}
      <section className="relative isolate flex h-[calc(100vh-6rem)] min-h-[520px] items-end text-white">
        <img src="/images/about-bg.jpg" alt="Dairy cows grazing on a green pasture" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_65%]" />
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

      <section className="pb-12">
        <div className="container-page">
          <dl className="relative z-10 -mt-8 grid grid-cols-2 gap-6 rounded-2xl bg-white p-8 shadow-xl lg:grid-cols-4">
            {STATS.map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-5xl font-bold text-brand-900">{value}</dt>
                <dd className="mt-1 text-slate-600">{label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <p className="font-display text-2xl font-bold leading-snug text-slate-900 lg:text-4xl">
            Chimertech is a Chennai company building diagnostics, herbal care and digital services that help dairy farmers act on animal health problems early.
          </p>
          <img src="/images/slides/team.jpg" alt="The Chimertech team at the office" className="w-full rounded-3xl" />
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-12">
        <div className="container-page">
          <h2 className={BIG}>From testing to treatment</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SOLUTIONS.map(([title, text, img]) => (
              <article key={title} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-lg">
                <img src={P + img} alt={title} className="h-56 w-full object-contain" />
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-2 flex-1 text-slate-600">{text}</p>
                <Link to="/products" className="mt-4 font-semibold text-brand-800 hover:underline">View products →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="technology" className="bg-brand-950 py-12 text-white">
        <div className="container-page">
          <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight lg:text-5xl">One connected ecosystem, from village to cloud</h2>
          <p className="mt-4 max-w-2xl text-lg text-emerald-100">Our phygital model pairs digital tools with people on the ground.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <img src="/images/slides/pashu.jpg" alt="The launch of Pashu Central" className="h-80 w-full rounded-3xl bg-white/10 object-contain" />
            <img src="/images/slides/pashu-bag.jpg" alt="A Pashu Central bag presentation" className="h-80 w-full rounded-3xl bg-white/10 object-contain" />
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/15 md:grid-cols-2">
            {TECH.map(([name, tag, text]) => (
              <article key={name} className="bg-brand-950 p-8 transition hover:bg-brand-900">
                <p className="text-sm font-semibold text-emerald-300">{tag}</p>
                <h3 className="mt-2 font-display text-3xl font-bold">{name}</h3>
                <p className="mt-3 text-emerald-100">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page">
          <h2 className={BIG}>A complete approach to mastitis</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {FLOW.map(([title, text], i) => (
              <li key={title} className="border-t-4 border-brand-800 pt-5">
                <span className="text-sm font-bold text-brand-800">Step {i + 1}</span>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-10 font-display text-2xl font-bold text-slate-900">More from our portfolio</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MORE.map(([name, text]) => (
              <li key={name} className="rounded-2xl bg-brand-50 p-6">
                <h4 className="font-bold text-brand-900">{name}</h4>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className={`${BIG} self-start lg:sticky lg:top-32`}>Why choose Chimertech</h2>
          <ul className="divide-y divide-slate-200">
            {WHY.map(([title, text]) => (
              <li key={title} className="py-5 first:pt-0">
                <h3 className="font-display text-2xl font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-lg text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-50 py-12">
        <div className="container-page">
          <h2 className={BIG}>Who we work for</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVE.map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-display text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate py-16 text-white">
        <img src="/images/slides/team-talk.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-brand-950/85" />
        <div className="container-page max-w-3xl">
          <h2 className="font-display text-4xl font-bold">Research that starts with the farm</h2>
          <p className="mt-5 text-lg leading-relaxed">Subclinical mastitis is an udder infection with no visible signs, so milk can be lost before anyone notices. Our research combines veterinary science, biotechnology and bioelectronics to make problems like this easier to find where the animal is.</p>
          <Link to="/about" className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand-950">Read our story</Link>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page">
          <h2 className={BIG}>Launches and recognition</h2>
          <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
            {STORIES.map(([file, caption]) => (
              <figure key={file}>
                <img src={`/images/slides/${file}`} alt={caption} className="h-auto w-full rounded-2xl" />
                <figcaption className="mt-3 text-slate-600">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-900 py-16 text-white">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="max-w-xl font-display text-3xl font-bold">Bring better animal health to your dairy community</h2>
          <Link to="/contact" className="rounded-full bg-white px-7 py-3 font-semibold text-brand-950">Talk to our team</Link>
        </div>
      </section>

      <section className="border-t border-brand-100 py-10">
        <div className="container-page text-center">
          <h2 className="font-bold text-slate-700">Supported through grants and programmes</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-3">
            {['DBT – BIRAC', 'DST – NIDHI PRAYAS', 'NSTEDB – Seed Fund', 'ICAR – IARI RKVY RAFTAAR', 'EDII – TN-IVP', 'HDFC Parivartan', 'SBI Foundation'].map((g) => (
              <li key={g} className="rounded-full border border-brand-100 px-4 py-2 text-sm font-semibold text-brand-900">{g}</li>
            ))}
          </ul>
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