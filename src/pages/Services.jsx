import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, Handshake } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { SERVICES } from '../data/ecosystem';

// Services / Solutions Page
// Owner: Mohan (Services / Solutions & business partnership CTAs)
// TODO (Mohan):
// 1. Add case study cards or dairy cooperative success stories.
// 2. Customize service offerings with region-specific deployment details.

export default function Services() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-brand-950 py-16 text-white lg:py-24">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="Services & Solutions"
            title="Tailored Dairy Health Programs for Farms, Unions & Partners"
            description="Beyond diagnostics and udder care products, Chimertech partners with dairy cooperatives, veterinary networks, and rural entrepreneurs to scale clean milk production."
          />
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-brand-600/50 hover:shadow-md"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900">
                    <Briefcase className="h-3.5 w-3.5" />
                    {service.audience}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Key Outcomes
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {service.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    to={`/contact?type=partnership&subject=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-brand-950"
                  >
                    Enquire About This Solution
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="section-pad bg-white border-t border-slate-200">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-brand-200 bg-brand-50 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-800">
                <Handshake className="h-4 w-4" />
                Business &amp; Institutional Partnerships
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Build a Healthier, Higher-Yield Dairy Network Together
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Whether you represent a milk union, commercial dairy farm, veterinary clinic, or
                want to launch a PashuCentral franchise, our team is ready to collaborate.
              </p>
            </div>
            <Link
              to="/contact?type=partnership"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Start a Partnership Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
