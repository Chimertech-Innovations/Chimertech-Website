import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Network,
  Smartphone,
  Stethoscope,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { ECOSYSTEM_PILLARS } from '../data/ecosystem';

// Phygital Ecosystem Page
// Owner: Mohan (Phygital Ecosystem: PashuCentral, PashuPartner, PashuX)
// TODO (Mohan):
// 1. Add architecture diagram / visual illustrations for PashuCentral, PashuPartner, and PashuX.
// 2. Add iHerd app screenshots and franchise impact metrics when provided by the team.

const PILLAR_ICONS = {
  pashucentral: Layers,
  pashupartner: Stethoscope,
  pashux: Cpu,
};

export default function Ecosystem() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-brand-950 py-16 text-white lg:py-24">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="Phygital Ecosystem"
            title="Unifying Physical Care, Field Vets & AI Intelligence"
            description="Chimertech’s phygital architecture connects rural dairy farms to diagnostic hardware, doorstep veterinary care, and cloud analytics through PashuCentral, PashuPartner, and PashuX."
          />
        </div>
      </section>

      {/* Three Core Pillars */}
      <section className="section-pad">
        <div className="container-page space-y-10">
          {ECOSYSTEM_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.id] || Network;
            return (
              <div
                key={pillar.id}
                className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-10"
              >
                <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3.5 py-1 text-xs font-semibold text-brand-900">
                    <Icon className="h-3.5 w-3.5" />
                    {pillar.badge}
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold text-slate-900">
                    {pillar.name}
                  </h2>
                  <p className="mt-1 text-base font-semibold text-brand-800">{pillar.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {pillar.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {pillar.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Placeholder */}
                <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {/* TODO (Mohan): Replace with platform screenshot / ecosystem graphic */}
                  <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F8FAF8] p-8 text-center">
                    <Icon className="h-12 w-12 text-brand-800" />
                    <p className="mt-3 font-display text-lg font-bold text-slate-900">
                      {pillar.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Visual diagram / UI showcase placeholder
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* iHerd Connected Sync Callout */}
      <section className="section-pad bg-white border-y border-slate-200">
        <div className="container-page">
          <div className="grid items-center gap-8 rounded-3xl bg-brand-950 p-8 text-white sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                <Smartphone className="h-4 w-4" />
                Connected with iHerd
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Seamless Field-to-Cloud Synchronization
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Every diagnostic check performed by PashuPartner professionals and every product
                supplied through PashuCentral feeds into continuous herd health tracking via iHerd
                and PashuX—creating a transparent, traceable dairy value chain.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                to="/contact?type=partnership"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
              >
                Become a PashuCentral Partner
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Enterprise Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
