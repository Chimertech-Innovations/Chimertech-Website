import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Cpu,
  FlaskConical,
  Leaf,
  Microscope,
  ShieldAlert,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

// Technology Page
// Owner: Tarakesh (Product and technology presentation)
// TODO (Tarakesh):
// 1. Add visual diagrams showing how Quadmastest detects subclinical mastitis quarter-by-quarter.
// 2. Add clinical validation graphs or published trial highlights if available.

const TECH_PILLARS = [
  {
    icon: Microscope,
    title: 'Reagent-Free Mastitis Sensing',
    description:
      'Quadmastest evaluates milk samples without chemical reagents or consumables, detecting subclinical mastitis at ~200,000 somatic cells/mL in roughly 10 seconds with ~98.6% accuracy.',
  },
  {
    icon: Leaf,
    title: 'Antibiotic-Free Theragnostics & AMR Control',
    description:
      'By identifying subclinical inflammation early and pairing diagnostics with polyherbal formulations like Mastoveda, Chimertech helps eliminate indiscriminate antibiotic misuse.',
  },
  {
    icon: Activity,
    title: 'Quarter-Specific Udder Profiling',
    description:
      'Instead of pooling milk across all four teats, quarter-by-quarter measurement isolates the exact affected quarter—enabling targeted care while preserving healthy milk yield.',
  },
  {
    icon: Cpu,
    title: 'Connected Field-to-Cloud Intelligence',
    description:
      'Diagnostic data from Quadmastest Pro and PashuPartner field visits sync seamlessly with iHerd and PashuX, giving farms and milk unions longitudinal herd health visibility.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Collect Quarter Milk Sample',
    detail: 'Draw a small milk sample from each udder quarter during routine milking.',
  },
  {
    step: '02',
    title: '10-Second Reagent-Free Scan',
    detail: 'Quadmastest analyzes subclinical mastitis markers without chemicals or recurring strips.',
  },
  {
    step: '03',
    title: 'Targeted Herbal & Hygiene Action',
    detail: 'Apply Mastoveda, FineKine, or veterinary care only where needed—protecting milk purity.',
  },
  {
    step: '04',
    title: 'Sync to iHerd & PashuX',
    detail: 'Track herd somatic cell trends, milk yield protection, and compliance over time.',
  },
];

export default function Technology() {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-brand-950 py-16 text-white lg:py-24">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="Deep-Tech R&D"
            title="Non-Invasive Veterinary Science Built for the Farm Gate"
            description="Chimertech translates laboratory-grade diagnostics and botanical science into rugged, zero-consumable tools designed for everyday dairy operations."
          />
        </div>
      </section>

      {/* Core Technology Pillars */}
      <section className="section-pad">
        <div className="container-page">
          <SectionHeader
            eyebrow="Core Innovations"
            title="Four Pillars Behind Chimertech’s Diagnostic Precision"
            description="Engineered to solve hidden subclinical mastitis losses and modernize herd healthcare without adding operational complexity."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TECH_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-800">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-pad bg-white border-y border-slate-200">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Field Workflow"
            title="From Farm-Gate Screening to Actionable Herd Intelligence"
            description="A simple four-step workflow usable by farmers, para-vets, and dairy collection centers."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6"
              >
                <span className="font-display text-3xl font-extrabold text-brand-700/30">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMR Impact Highlight */}
      <section className="section-pad">
        <div className="container-page">
          <div className="grid items-center gap-8 rounded-3xl bg-brand-900 p-8 text-white sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                <ShieldAlert className="h-4 w-4" />
                Antimicrobial Stewardship
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Fighting Antimicrobial Resistance (AMR) in the Dairy Supply Chain
              </h2>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Subclinical mastitis often goes undetected until it becomes severe, triggering heavy
                antibiotic treatments and milk rejection. Early reagent-free screening empowers
                farmers to intervene sooner with herbal and hygiene protocols—protecting consumers,
                cattle, and farm income.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                to="/products/quadmastest"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-bold text-brand-950 transition hover:bg-emerald-300"
              >
                <FlaskConical className="h-4 w-4" />
                Explore Quadmastest
              </Link>
              <Link
                to="/contact?type=research"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                R&amp;D Collaboration Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
