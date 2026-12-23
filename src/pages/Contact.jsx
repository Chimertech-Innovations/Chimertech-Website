import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { COMPANY } from '../data/company';

// Contact Us & Enquiry Page
// Owner: Mohan (Contact Us, contact information, and business enquiry forms)
// TODO (Mohan):
// 1. Connect form submission to your backend endpoint / Formspree / EmailJS when ready.
// 2. Embed an interactive Google Map iframe for the Chennai office address if desired.

const ENQUIRY_TYPES = [
  { value: 'product', label: 'Product Enquiry' },
  { value: 'demo', label: 'Request a Product Demo' },
  { value: 'partnership', label: 'PashuCentral Franchise / Business Partnership' },
  { value: 'research', label: 'R&D / Institutional Collaboration' },
  { value: 'general', label: 'General Corporate Enquiry' },
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'product';
  const initialProduct = searchParams.get('product') || '';
  const initialSubject = searchParams.get('subject') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    enquiryType: ENQUIRY_TYPES.some((t) => t.value === initialType) ? initialType : 'product',
    message: initialProduct
      ? `I would like to enquire about ${initialProduct}.`
      : initialSubject
        ? `I would like to learn more about: ${initialSubject}.`
        : '',
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-brand-950 py-16 text-white lg:py-24">
        <div className="container-page">
          <SectionHeader
            dark
            eyebrow="Contact Chimertech"
            title="Connect with Our Sales, Veterinary & R&D Teams"
            description="Have a question about Quadmastest, mastitis management programs, or PashuCentral partnerships? Send us an enquiry and our team will respond promptly."
          />
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          {/* Contact Information Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Corporate Headquarters
              </h2>
              <div className="mt-6 space-y-5 text-sm text-slate-600">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Office Address</p>
                    <p className="mt-1 leading-relaxed">{COMPANY.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="mt-1">
                      Sales:{' '}
                      <a
                        href={`mailto:${COMPANY.emails.sales}`}
                        className="font-medium text-brand-800 hover:underline"
                      >
                        {COMPANY.emails.sales}
                      </a>
                    </p>
                    <p className="mt-0.5">
                      Research:{' '}
                      <a
                        href={`mailto:${COMPANY.emails.research}`}
                        className="font-medium text-brand-800 hover:underline"
                      >
                        {COMPANY.emails.research}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <ul className="mt-1 space-y-1">
                      {COMPANY.phones.map((phone) => (
                        <li key={phone}>
                          <a
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="font-medium text-brand-800 hover:underline"
                          >
                            {phone}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-brand-200 bg-brand-50 p-6 text-sm text-brand-950">
              <p className="font-display font-bold">Corporate Enquiries Only</p>
              <p className="mt-1.5 leading-relaxed text-slate-700">
                Chimertech provides B2B, dairy cooperative, veterinary, and farm-scale consultations.
                Submit the enquiry form for technical datasheets, demos, or distributor information.
              </p>
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                  <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                    Thank You for Your Enquiry
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    We have recorded your message for{' '}
                    <span className="font-semibold text-slate-900">{formData.fullName}</span>. Our
                    team at Chimertech will get back to you shortly via{' '}
                    <span className="font-semibold text-slate-900">{formData.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        organization: '',
                        email: '',
                        phone: '',
                        enquiryType: 'product',
                        message: '',
                      });
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Send a Business Enquiry
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Fill out the form below and our relevant department will reach out within 1–2
                    business days.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Dr. / Mr. / Ms. Full Name"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Farm / Dairy / Organization
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="Dairy Cooperative, Farm, or Clinic"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/20"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@organization.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98XXX XXXXX"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiryType"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Enquiry Type *
                      </label>
                      <select
                        id="enquiryType"
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/20"
                      >
                        {ENQUIRY_TYPES.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Message / Requirements *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your herd size, products of interest, or partnership goals..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      Submit Enquiry
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
