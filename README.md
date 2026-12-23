# Chimertech Corporate Website — Starter Template

Starter React + Vite + Tailwind CSS corporate website for **Chimertech Private Limited**, structured directly around the **Chimertech Website Redesign Task Plan (22–26 December 2026)**.

> **Scope Reminder:** Corporate website only. No e-commerce, shopping cart, checkout, or online payment functionality. Use enquiry and partnership CTAs throughout.

---

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To verify a production build before final handover:

```bash
npm run build
npm run preview
```

---

## Team Ownership & File Map

Each intern owns dedicated page files and data modules so everyone can work in parallel with minimal merge conflicts.

| Intern | Responsibility | Routes | Files to Edit |
| :--- | :--- | :--- | :--- |
| **Sheri** | Company identity, shared header/footer, first impression | `/`, `/about` | `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/pages/Home.jsx`, `src/pages/About.jsx`, `src/data/company.js` |
| **Tarakesh** | Products, categories, product details, technology | `/products`, `/products/:slug`, `/technology` | `src/pages/Products.jsx`, `src/pages/ProductDetail.jsx`, `src/pages/Technology.jsx`, `src/data/products.js` |
| **Mohan** | Phygital ecosystem, services/solutions, contact, final integration | `/ecosystem`, `/services`, `/contact` | `src/pages/Ecosystem.jsx`, `src/pages/Services.jsx`, `src/pages/Contact.jsx`, `src/data/ecosystem.js` |

---

## Design Standards

- **Colors** (configured in `src/index.css`):
  - Primary Brand Green: `brand-950` (`#052e22`), `brand-900` (`#0b4f3a`), `brand-800` (`#0f6b4d`), `brand-600` (`#16a374`)
  - Surface Background: `#F8FAF8` and `#FFFFFF`
  - Text: Slate (`slate-900` headings, `slate-600` body)
- **Typography**: `Plus Jakarta Sans` for headings (`font-display`), `Inter` for body copy.
- **Layout Utilities**: Use `.container-page` and `.section-pad` for consistent alignment and spacing across all pages.
- **Images**: Place official logos, product photos, and team photos in `public/images/` and replace the marked `TODO` placeholder boxes in each page.

---

## Reference Benchmarks

Inspired by clean, science-backed dairy & livestock agritech corporate sites:
Stellapps, Afimilk, Labby, Halter, CowManager, Allflex, Mastatest, Lely, and Datamars Livestock.
