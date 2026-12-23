import { Link } from 'react-router-dom';
import { Award, Compass, Eye, ArrowRight, Building2, UserCheck } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { COMPANY, INCUBATION_PARTNERS, MILESTONES } from '../data/company';

// About Us Page
// Owner: Sheri (Company identity, history, mission, and vision)
// TODO (Sheri):
// 1. Add founder & team photos and expanded leadership bios.
// 2. Add awards / press recognition badges if available from chimertech.com.

export default function About() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-brand-950 py-16 text-white lg:py-24">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="About Chimertech"
            title="Empowering India’s Dairy Ecosystem with Accessible Deep-Tech"
            description={`Founded in ${COMPANY.founded} and headquartered in ${COMPANY.headquarters}, ${COMPANY.name} builds point-of-care diagnostics, antibiotic-free udder care, and phygital healthcare infrastructure for cattle and dairy farmers.`}
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-800">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-slate-900">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To establish sustainable, eco-friendly, and technology-driven agricultural and
                animal husbandry practices by creating rapid, point-of-care, non-invasive
                theragnostic tools that prioritize precision, cost-efficiency, and ease of use for
                rural farmers and veterinarians.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-800">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-slate-900">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To build the empowering healthcare and intelligence backbone for India’s dairy
                economy—bringing dignity to farmers, combating Antimicrobial Resistance (AMR) by
                reducing unnecessary antibiotic misuse, and strengthening rural financial
                resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-pad bg-white border-y border-slate-200">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {/* TODO (Sheri): Replace placeholder with Founder portrait */}
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-[#F8FAF8] p-8 text-center">
                <UserCheck className="h-12 w-12 text-brand-800" />
                <p className="mt-3 font-display text-base font-bold text-slate-900">
                  {COMPANY.founder}
                </p>
                <p className="text-xs text-slate-500">{COMPANY.founderTitle}</p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Leadership"
                title={`Led by ${COMPANY.founder}`}
                description="Chimertech is backed by an interdisciplinary team bringing decades of combined expertise across pharmaceuticals, in-vitro diagnostics (IVD), biotechnology, and veterinary science."
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                With deep field understanding of Indian dairy farming challenges, our team designs
                every device and formulation to operate reliably outside laboratory walls—right at
                village collection centers and smallholder farms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Journey / Timeline */}
      <section className="section-pad">
        <div className="container-page">
          <SectionHeader
            eyebrow="Our Journey"
            title="Milestones in Smart Dairy Innovation"
            description="How Chimertech evolved from a mastitis diagnostics breakthrough into an integrated phygital livestock ecosystem."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-900">
                  {item.year}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Incubations & Research */}
      <section className="section-pad bg-white border-t border-slate-200">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Scientific Ecosystem"
            title="Supported by Premier Research & Incubation Partners"
            description="Our R&D and clinical validation initiatives are backed by leading agricultural, engineering, and veterinary institutions across India."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {INCUBATION_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 text-center"
              >
                <Building2 className="h-7 w-7 text-brand-800" />
                <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                  {partner.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600">{partner.role}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              <Award className="h-4 w-4 text-emerald-300" />
              Connect with Chimertech Leadership
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
