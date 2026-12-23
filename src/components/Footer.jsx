import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../data/company';

// Shared Site Footer
// Owner: Sheri (Company identity, shared header & footer)

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-slate-300">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 text-white">
                <ShieldCheck className="h-5 w-5 text-emerald-300" />
              </div>
              <div className="leading-tight">
                <span className="block font-display text-lg font-extrabold text-white">
                  {COMPANY.shortName}
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-emerald-300">
                  Private Limited
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Pioneering reagent-free mastitis diagnostics, herbal udder care, and a connected
              phygital ecosystem for sustainable dairy farming across India.
            </p>
            <p className="text-xs text-slate-500">
              Corporate Website • B2B, Dairy Cooperatives &amp; Veterinary Enquiries
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-300 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-300 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/technology" className="hover:text-emerald-300 transition">
                  Technology &amp; R&amp;D
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-300 transition">
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/products" className="hover:text-emerald-300 transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products/quadmastest" className="hover:text-emerald-300 transition">
                  Quadmastest Device
                </Link>
              </li>
              <li>
                <Link to="/ecosystem" className="hover:text-emerald-300 transition">
                  Phygital Ecosystem
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-emerald-300 transition">
                  Services &amp; Partnerships
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={`mailto:${COMPANY.emails.sales}`}
                  className="hover:text-emerald-300 transition"
                >
                  {COMPANY.emails.sales}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={`tel:${COMPANY.phones[0].replace(/\s+/g, '')}`}
                  className="hover:text-emerald-300 transition"
                >
                  {COMPANY.phones[0]}
                </a>
              </li>
            </ul>
            <Link
              to="/contact?type=partnership"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
            >
              Partner with Chimertech
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p>Chennai, Tamil Nadu, India • Smart Dairy &amp; Livestock Healthcare</p>
        </div>
      </div>
    </footer>
  );
}
