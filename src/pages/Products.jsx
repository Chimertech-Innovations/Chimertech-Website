import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from 'lucide-react';
import Reveal, { BackToTop, ScrollProgress } from '../components/Reveal';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';

// Products & Official Subcategory Page
// - Single-frame horizontal product cards (NO double border box, big plain-white image, spacious text)
// - Collapsible left category sidebar (closing expands products full width to the screen edge)
// - Top-left Back button uses navigate(-1) to go to previous page
// - Removed duplicate pill bar & old back button; prominent Category heading + big Search bar
// - All product backgrounds pure white (#FFFFFF) with soft feather on formerly tinted studio bottles
// - Institutional enquiries CTA redesigned as a hover-animated card with background image

// Exact chimertech.shop collection mapping for every category
const SHOP_CATEGORY_MAP = {
  'mastitis-udder-care': 'Disease Management · Prevention & Hygiene',
  'rapid-diagnostics': 'Disease Management · Detection / Diagnosis / Field Tests',
  'nutrition-supplements': 'Nutrition · Cattle, Calf & Goat Supplements',
  'milking-machinery': 'Farm Equipments · Milking & Milk Processing',
  'farm-machinery': 'Farm Equipments · Fodder & Farm Maintenance',
  'breeding-id': 'Breeding & Herd Management · AI Equipment & Animal ID',
  'vet-tools-care': 'Farm Equipments · Veterinarian Use, Cattle Comfort & Hygiene',
};

function getProductImage(product) {
  return product.slug === 'quadmastest'
    ? '/images/technology/quadmastest-cutout.webp'
    : product.image;
}

// 3D Perspective Coverflow Stage with endless circular mouse-wheel scrolling & slow auto-glide.
// - Card 07 forward wraps to Card 01; Card 01 backward wraps to Card 07.
// - Transparent stage & frosted glass cards floating over the page background.
// - Real pure-white product photos, full category description & available subcategories on each card.
function CategoryCoverflowStage({ categories, onOpenCategory }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const stageRef = useRef(null);
  const wheelLockRef = useRef(0);
  const dragStartXRef = useRef(null);
  const activeIdxRef = useRef(0);
  activeIdxRef.current = activeIdx;

  const totalCats = categories.length;

  function goTo(idx) {
    const wrapped = (idx + totalCats) % totalCats;
    setActiveIdx(wrapped);
  }

  // Slow continuous auto-advance one card at a time (01 → 02 → ... → 07 → 01),
  // pausing gently whenever the user hovers or touches the carousel.
  useEffect(() => {
    if (paused || totalCats <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((cur) => (cur + 1) % totalCats);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, totalCats]);

  // Native non-passive wheel listener with true endless circular wrap-around:
  // Card 07 forward → Card 01, Card 01 backward → Card 07.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const dominant = absX > absY ? e.deltaX : e.deltaY;
      if (Math.abs(dominant) < 6) return;

      e.preventDefault();
      const now = Date.now();
      if (now - wheelLockRef.current < 320) return;
      wheelLockRef.current = now;

      const cur = activeIdxRef.current;
      const goingNext = dominant > 0;
      const next = goingNext
        ? (cur + 1) % totalCats
        : (cur - 1 + totalCats) % totalCats;

      setActiveIdx(next);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [totalCats]);

  function onPointerDown(e) {
    dragStartXRef.current = e.clientX;
  }

  function onPointerUp(e) {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) goTo(activeIdx + 1);
      else goTo(activeIdx - 1);
    }
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIdx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIdx - 1);
    }
  }

  return (
    <Reveal>
      <div
        className="space-y-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {/* Top 3D Perspective Stage — Transparent wrapper floating directly over page background */}
        <div
          ref={stageRef}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStartXRef.current = null;
          }}
          aria-label="3D category coverflow carousel"
          className="relative overflow-hidden bg-transparent px-1 py-0 focus:outline-none sm:px-4"
        >
          {/* 3D Perspective Track — Maximized width & height to fill one single frame cleanly */}
          <div className="coverflow-stage relative mx-auto flex h-[458px] w-full max-w-[1400px] select-none items-center justify-center sm:h-[472px]">
            {categories.map((cat, i) => {
              let offset = i - activeIdx;
              if (offset > totalCats / 2) offset -= totalCats;
              if (offset < -totalCats / 2) offset += totalCats;
              const abs = Math.abs(offset);
              const visible = abs <= 2;

              const txDesktop = offset * 355;
              const tz = -abs * 165;
              const ry = offset * -22;
              const sc = abs === 0 ? 1 : abs === 1 ? 0.82 : 0.66;
              const op = !visible ? 0 : abs === 0 ? 1 : abs === 1 ? 0.8 : 0.42;
              const z = 40 - abs * 10;
              const isAct = abs === 0;
              const num = String(i + 1).padStart(2, '0');

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    if (isAct) onOpenCategory(cat.id);
                    else goTo(i);
                  }}
                  style={{
                    transform: `translateX(${txDesktop}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`,
                    opacity: op,
                    zIndex: z,
                    pointerEvents: visible ? 'auto' : 'none',
                  }}
                  className={`coverflow-card group absolute flex h-[446px] w-[330px] flex-col overflow-hidden rounded-2xl border text-left text-white sm:h-[462px] sm:w-[490px] lg:w-[560px] ${
                    isAct
                      ? 'border-[#9EE2C3]/65 bg-gradient-to-br from-[#041A12] via-[#062319] to-[#0B4F3A] shadow-[0_26px_58px_rgba(4,26,18,0.44)]'
                      : 'border-[#0B4F3A]/60 bg-gradient-to-br from-[#041A12]/92 via-[#062319]/90 to-[#0B4F3A]/86 shadow-[0_14px_34px_rgba(4,26,18,0.22)] hover:border-[#9EE2C3]/60'
                  }`}
                >
                  {/* Larger commanding pure-white studio image zone */}
                  <div className="relative flex h-[215px] w-full items-center justify-center overflow-hidden bg-white p-2 sm:h-[234px]">
                    <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-[#EAF4EF] px-2.5 py-0.5 text-[11.5px] font-extrabold tabular-nums text-[#0B4F3A]">
                      {num}
                    </span>
                    <span className="absolute right-3.5 top-3.5 z-10 rounded-full bg-[#EAF4EF] px-2.5 py-0.5 text-[11px] font-bold text-[#0B4F3A]">
                      {cat.count} products
                    </span>
                    <img
                      src={cat.heroImage}
                      alt={cat.label}
                      loading="lazy"
                      draggable={false}
                      className="h-[96%] max-h-[222px] w-auto max-w-[96%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                  </div>

                  {/* Card Body: Name + About Info + Available Subcategories */}
                  <div className="flex flex-1 flex-col justify-between px-4 py-3.5 sm:px-5 sm:py-4">
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#9EE2C3]">
                        {cat.shopRef}
                      </p>
                      <h3
                        className="mt-0.5 line-clamp-1 text-[20px] font-extrabold leading-snug text-white sm:text-[22px]"
                        style={{ fontFamily: 'var(--font-editorial)' }}
                      >
                        {cat.label}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.45] text-[#E2EFE9] sm:text-[13px]">
                        {cat.description}
                      </p>

                      {/* Available Subcategories right on the moving card */}
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {cat.subGroups.slice(0, 4).map((sub) => (
                          <span
                            key={sub.name}
                            className="rounded-md border border-white/25 bg-white/10 px-2 py-0.5 text-[10.5px] font-semibold text-[#ECFDF5]"
                          >
                            {sub.name} · {sub.count}
                          </span>
                        ))}
                        {cat.subGroups.length > 4 && (
                          <span className="rounded-md bg-[#9EE2C3] px-2 py-0.5 text-[10.5px] font-bold text-[#041A12]">
                            +{cat.subGroups.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-2 text-[12px] font-bold text-[#9EE2C3]">
                      <span>
                        {cat.subGroups.length}{' '}
                        {cat.subGroups.length === 1 ? 'subcategory' : 'subcategories'}
                      </span>
                      <span>{isAct ? 'Click to Explore →' : 'Click to Center →'}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Small animated mouse-scroll indicator + compact slide counter kept cleanly inside frame */}
          <div className="flex items-center justify-center gap-2.5 pt-0.5">
            <span
              aria-hidden="true"
              className="flex h-6 w-[16px] items-start justify-center rounded-full border-2 border-[#0B4F3A] bg-white/80 pt-0.5 backdrop-blur-sm"
            >
              <span className="mouse-wheel-dot h-1.5 w-1 rounded-full bg-[#0B4F3A]" />
            </span>
            <span className="rounded-full border border-[#0B4F3A]/25 bg-white/80 px-3 py-0.5 text-[12px] font-extrabold tabular-nums text-[#0B4F3A] backdrop-blur-sm">
              {String(activeIdx + 1).padStart(2, '0')} / {String(totalCats).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// Single clean full-width frame per product (NO inner border box around the image!)
function ProductFrame({ product }) {
  return (
    <article className="group grid w-full items-stretch overflow-hidden rounded-2xl border border-[#DCE5E0] bg-white shadow-[0_4px_18px_rgba(11,79,58,0.04)] transition-all duration-300 hover:border-[#0B4F3A]/50 hover:shadow-[0_14px_34px_rgba(11,79,58,0.1)] md:grid-cols-12">
      {/* Big Plain-White Image — ZERO inner border box */}
      <Link
        to={`/products/${product.slug}`}
        className="flex h-72 w-full items-center justify-center overflow-hidden bg-white p-6 sm:h-80 sm:p-8 md:col-span-5 md:h-auto md:min-h-[300px]"
      >
        <img
          src={getProductImage(product)}
          alt={product.imageAlt}
          loading="lazy"
          className="max-h-64 max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.09] group-active:scale-[1.05] sm:max-h-72"
        />
      </Link>

      {/* Bigger, Well-Spaced Text Content */}
      <div className="flex flex-col justify-between bg-white p-7 sm:p-10 md:col-span-7">
        <div>
          <p className="origin-left text-[13px] font-bold uppercase tracking-[0.09em] text-[#0B4F3A] transition-transform duration-200 group-hover:scale-[1.02]">
            {product.group}
          </p>

          <Link to={`/products/${product.slug}`}>
            <h3
              className="origin-left mt-2.5 text-2xl font-extrabold leading-snug tracking-[-0.015em] text-[#0F172A] transition-all duration-200 hover:scale-[1.02] hover:text-[#0B4F3A] group-hover:text-[#0B4F3A] sm:text-[1.75rem]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              {product.name}
            </h3>
          </Link>

          <p className="mt-4 line-clamp-3 text-[16px] leading-[1.78] text-[#475569] sm:text-[16.5px]">
            {product.summary}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-[#E6ECE9] pt-5">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#0B4F3A] px-6 py-3 text-[14.5px] font-bold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-[#063225] active:scale-[0.98]"
          >
            Specifications
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link
            to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center rounded-md border-2 border-[#0B4F3A] bg-white px-6 py-3 text-[14.5px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.04] hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || '';
  const initialSub = searchParams.get('sub') || '';

  const categoryDirectory = useMemo(() => {
    return PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
      const items = PRODUCTS.filter((p) => p.category === cat.id);
      const subGroups = [];
      const seen = new Set();
      for (const item of items) {
        if (!seen.has(item.group)) {
          seen.add(item.group);
          subGroups.push({
            name: item.group,
            count: items.filter((p) => p.group === item.group).length,
          });
        }
      }
      return {
        ...cat,
        shopRef: SHOP_CATEGORY_MAP[cat.id] || cat.label,
        count: items.length,
        subGroups,
        featuredProducts: items.slice(0, 4).map((x) => ({ slug: x.slug, name: x.name })),
        heroImage:
          cat.id === 'mastitis-udder-care'
            ? '/images/technology/quadmastest-cutout.webp'
            : cat.id === 'rapid-diagnostics'
              ? '/images/products/preg-kine-pregnancy-test-kit-for-cattle-blood-10-set.webp'
              : cat.image,
      };
    });
  }, []);

  const totalSubcategories = useMemo(
    () => categoryDirectory.reduce((sum, c) => sum + c.subGroups.length, 0),
    [categoryDirectory]
  );

  const selectedCategory =
    initialCat === 'all' || categoryDirectory.some((c) => c.id === initialCat) ? initialCat : '';
  const selectedSub = selectedCategory && selectedCategory !== 'all' ? initialSub : '';
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCat, setExpandedCat] = useState(selectedCategory || 'mastitis-udder-care');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const isDirectoryMode = selectedCategory === '' && searchQuery.trim() === '';
  const activeCatObj = categoryDirectory.find((c) => c.id === selectedCategory);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchCat =
        selectedCategory === '' ||
        selectedCategory === 'all' ||
        product.category === selectedCategory;
      const matchSub = !selectedSub || product.group === selectedSub;
      const matchQ =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.group.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchCat && matchSub && matchQ;
    });
  }, [selectedCategory, selectedSub, searchQuery]);

  const groupedResults = useMemo(() => {
    const groups = [];
    const seen = new Set();
    for (const p of filteredProducts) {
      const key = `${p.category}::${p.group}`;
      if (!seen.has(key)) {
        seen.add(key);
        groups.push({
          categoryId: p.category,
          categoryLabel: p.categoryLabel,
          name: p.group,
          items: filteredProducts.filter((x) => x.category === p.category && x.group === p.group),
        });
      }
    }
    return groups;
  }, [filteredProducts]);

  function smoothScrollToSection(id, duration = 1100) {
    const target = document.getElementById(id);
    if (!target) return;
    const startY = window.scrollY || window.pageYOffset;
    const targetY = Math.max(0, target.getBoundingClientRect().top + startY - 80);
    const distance = targetY - startY;
    let startTime = null;

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }

  function openCategory(catId, sub = '') {
    setSearchQuery('');
    if (catId && catId !== 'all') {
      setExpandedCat(catId);
      setSearchParams(sub ? { category: catId, sub } : { category: catId });
    } else if (catId === 'all') {
      setSearchParams({ category: 'all' });
    } else {
      setSearchParams({});
    }
    setTimeout(() => {
      document.getElementById('catalogue-main')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }

  function clearAll() {
    setSearchQuery('');
    setSearchParams({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleTopBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      clearAll();
    }
  }

  const currentHeading = searchQuery.trim()
    ? `Search: “${searchQuery.trim()}”`
    : selectedSub
      ? selectedSub
      : activeCatObj
        ? activeCatObj.label
        : 'All Official Products';

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#F3F7F5] font-[var(--font-corp)] text-[#0F172A]">
      {/* Rich Full-Page Corporate Background Image (bounded strictly to this page so Footer stays fully visible) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#DCE6E0]"
      >
        <div
          className="h-full w-full opacity-[0.78] brightness-[0.82] contrast-[1.05] saturate-[0.9]"
          style={{
            backgroundImage: "url('/images/heroes/products-hero-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F8F6]/44 via-[#F6F9F7]/36 to-[#E5EDE9]/48" />
      </div>

      <ScrollProgress />
      <BackToTop />

      {/* 1. FULL-FRAME AI BACKGROUND HERO (NO search bar in heading) */}
      <header className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-[#062118] text-white">
        <img
          src="/images/heroes/products-hero-bg.jpg"
          alt="Modern precision dairy diagnostics facility"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041A12]/92 via-[#072B1E]/76 to-[#0B4F3A]/35"
        />

        <div className="relative mx-auto w-full max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#C8DDD3]"
          >
            <Link to="/" className="transition hover:scale-[1.03] hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <button
              type="button"
              onClick={clearAll}
              className="transition hover:scale-[1.03] hover:text-white"
            >
              Products
            </button>
            {activeCatObj && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="font-semibold text-white">{activeCatObj.label}</span>
              </>
            )}
          </nav>

          <p className="reveal-load text-[13px] font-bold uppercase tracking-[0.14em] text-[#9EE2C3]">
            Chimertech Official Subcategory Page
          </p>
          <h1
            className="reveal-load mt-3 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.75rem]"
            style={{ fontFamily: 'var(--font-editorial)', '--reveal-delay': '80ms' }}
          >
            {selectedSub
              ? selectedSub
              : activeCatObj
                ? activeCatObj.label
                : selectedCategory === 'all'
                  ? 'All Official Products'
                  : 'Complete Dairy Health & Equipment Catalogue'}
          </h1>
          <p
            className="reveal-load mt-5 max-w-2xl text-[17.5px] leading-[1.7] text-[#E2EFE9] sm:text-[18.5px]"
            style={{ '--reveal-delay': '160ms' }}
          >
            {activeCatObj && !selectedSub
              ? activeCatObj.description
              : 'Explore Chimertech’s full range of reagent-free mastitis diagnostics, udder hygiene care, rapid test kits, livestock nutrition, milking machinery, breeding tools, and veterinary equipment.'}
          </p>

          <div
            className="reveal-load mt-9 flex flex-wrap items-center gap-4"
            style={{ '--reveal-delay': '240ms' }}
          >
            <button
              type="button"
              onClick={() => smoothScrollToSection('catalogue-main', 1100)}
              className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-[15px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.04] hover:bg-[#0B4F3A] hover:text-white active:scale-[0.98] active:bg-[#0B4F3A] active:text-white"
            >
              Our Product Categories
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openCategory('all')}
              className="inline-flex items-center gap-2 rounded-md border border-white/60 bg-white/10 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:scale-[1.04] hover:border-white hover:bg-white hover:text-[#0B4F3A] active:scale-[0.98]"
            >
              Browse All {PRODUCTS.length} Products
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/25 pt-7 text-[14px] text-[#DCECE5]">
            <span className="transition-transform duration-200 hover:scale-[1.05]">
              <strong className="text-2xl font-extrabold text-white">{PRODUCTS.length}</strong>{' '}
              Products
            </span>
            <span className="transition-transform duration-200 hover:scale-[1.05]">
              <strong className="text-2xl font-extrabold text-white">
                {categoryDirectory.length}
              </strong>{' '}
              Categories
            </span>
            <span className="transition-transform duration-200 hover:scale-[1.05]">
              <strong className="text-2xl font-extrabold text-white">{totalSubcategories}</strong>{' '}
              Subcategories
            </span>
            <div className="flex items-center gap-4">
              <a
                href="https://www.chimertech.shop"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#9EE2C3] transition hover:scale-[1.05] hover:text-white"
              >
                chimertech.shop
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN CATALOGUE OVER SUBTLE CORPORATE BACKGROUND */}
      <div id="catalogue-main" className="scroll-mt-[80px] bg-white/15">
        {isDirectoryMode ? (
          /* 2A. OUR PRODUCT CATEGORIES — ONE BIG SINGLE FRAME PER CATEGORY */
          <section className="mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-[1440px] flex-col justify-center bg-transparent px-4 py-1 sm:px-6 lg:px-8 lg:py-1.5">
            <div className="mb-1 flex flex-wrap items-end justify-between gap-3 border-b border-[#DFE6E2] pb-1.5">
              <div>
                <h2
                  className="text-2xl font-extrabold tracking-[-0.02em] text-[#0B4F3A] sm:text-3xl lg:text-[2.15rem]"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Our Product Categories
                </h2>
                <p className="mt-0.5 text-[14.5px] font-medium text-black sm:text-[15.5px]">
                  Select any category or subcategory below to view detailed specifications and
                  enquire directly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCategory('all')}
                className="rounded-md border-2 border-[#0B4F3A] bg-white px-5 py-2.5 text-[14px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.03] hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
              >
                View All {PRODUCTS.length} Products
              </button>
            </div>

            <CategoryCoverflowStage
              categories={categoryDirectory}
              onOpenCategory={openCategory}
            />
          </section>
        ) : (
          /* 2B. SUBCATEGORY / CATEGORY / ALL PRODUCTS VIEW */
          <section className="mx-auto w-full max-w-[1440px] bg-transparent px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
            {/* Top Toolbar: Left Back (navigate -1) + Sidebar Toggle + Category Heading + BIG Search Bar */}
            <div className="mb-10 space-y-5 border-b border-[#E5EAE7] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleTopBack}
                    className="inline-flex items-center gap-2 rounded-md border-2 border-[#0B4F3A] bg-white px-4 py-2 text-[14px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.03] hover:bg-[#0B4F3A] hover:text-white active:bg-[#0B4F3A] active:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>

                  {!sidebarOpen && (
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(true)}
                      className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-[14px] font-semibold text-[#0F172A] transition hover:border-[#0B4F3A] hover:bg-[#EAF4EF] hover:text-[#0B4F3A]"
                    >
                      <PanelLeftOpen className="h-4 w-4" />
                      Categories
                    </button>
                  )}
                </div>

                {/* Big Search Bar */}
                <div className="relative w-full md:w-[440px] lg:w-[520px]">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0B4F3A]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, kits, or equipment…"
                    aria-label="Search products"
                    className="w-full rounded-lg border-2 border-[#CBD5E1] bg-white py-3.5 pl-12 pr-28 text-[15.5px] font-medium text-[#0F172A] placeholder:text-[#64748B] transition focus:border-[#0B4F3A] focus:outline-none focus:ring-2 focus:ring-[#0B4F3A]/15"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-24 top-1/2 -translate-y-1/2 rounded p-1 text-[#64748B] hover:text-[#0F172A]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-[#0B4F3A] px-4 py-2 text-[13.5px] font-bold text-white">
                    Search
                  </span>
                </div>
              </div>

              {/* Prominent Centered Subcategory / Category Heading */}
              <div className="w-full pt-3 text-center">
                {activeCatObj && selectedSub && (
                  <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0B4F3A]">
                    {activeCatObj.label}
                  </p>
                )}
                <h2
                  className="mx-auto mt-1 w-full text-center text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] sm:text-5xl lg:text-[3.5rem]"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  {currentHeading}
                </h2>
                <p className="mt-3 inline-flex rounded-full bg-[#EAF4EF] px-4 py-1 text-[13.5px] font-bold text-[#0B4F3A]">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
              </div>
            </div>

            {/* Collapsible Sidebar + Full-Width Single-Frame Product Cards */}
            <div
              className={`grid gap-10 ${
                sidebarOpen ? 'lg:grid-cols-[270px_minmax(0,1fr)]' : 'grid-cols-1'
              }`}
            >
              {sidebarOpen && (
                <aside className="min-w-0">
                  <div className="relative rounded-xl border border-[#DCE5E0] bg-white p-4 lg:sticky lg:top-[104px]">
                    {/* Side-edge Close Handle Tab (Desktop) */}
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(false)}
                      aria-label="Close categories sidebar"
                      title="Hide categories"
                      className="absolute -right-4 top-1/2 z-20 hidden h-10 w-8 -translate-y-1/2 items-center justify-center rounded-r-lg border border-l-0 border-[#063225] bg-[#0B4F3A] text-white shadow-md transition-all duration-200 hover:bg-[#063225] hover:translate-x-0.5 lg:flex"
                    >
                      <PanelLeftClose className="h-4 w-4" />
                    </button>

                    <div className="mb-3 flex items-center justify-between border-b border-[#E5EAE7] pb-2.5">
                      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B4F3A]">
                        Our Product Categories
                      </p>
                      <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close categories sidebar"
                        title="Hide categories"
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold text-[#475569] transition hover:bg-[#EAF4EF] hover:text-[#0B4F3A] lg:hidden"
                      >
                        <PanelLeftClose className="h-4 w-4" />
                        <span>Close</span>
                      </button>
                    </div>

                    <ul className="space-y-1">
                      <li>
                        <button
                          type="button"
                          onClick={() => openCategory('all')}
                          className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[14px] font-semibold transition ${
                            selectedCategory === 'all' && !selectedSub
                              ? 'bg-[#0B4F3A] text-white'
                              : 'text-[#1E293B] hover:bg-[#EAF4EF] hover:text-[#0B4F3A]'
                          }`}
                        >
                          <span>All Products</span>
                          <span className="tabular-nums">{PRODUCTS.length}</span>
                        </button>
                      </li>

                      {categoryDirectory.map((cat) => {
                        const isCatActive = selectedCategory === cat.id;
                        const isExpanded = expandedCat === cat.id || isCatActive;
                        return (
                          <li key={cat.id}>
                            <div className="flex items-center">
                              <button
                                type="button"
                                onClick={() => openCategory(cat.id)}
                                className={`flex flex-1 items-center justify-between rounded-md px-3 py-2 text-left text-[14px] transition ${
                                  isCatActive && !selectedSub
                                    ? 'bg-[#0B4F3A] font-bold text-white'
                                    : isCatActive
                                      ? 'font-bold text-[#0B4F3A] hover:bg-[#EAF4EF]'
                                      : 'font-medium text-[#334155] hover:bg-[#EAF4EF] hover:text-[#0B4F3A]'
                                }`}
                              >
                                <span className="pr-2 leading-snug">{cat.shortLabel}</span>
                                <span className="text-[12px] tabular-nums">{cat.count}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setExpandedCat(isExpanded ? '' : cat.id)}
                                aria-label={`Toggle subcategories for ${cat.label}`}
                                className="ml-0.5 rounded p-1.5 text-[#64748B] hover:bg-[#EAF4EF] hover:text-[#0B4F3A]"
                              >
                                <ChevronDown
                                  className={`h-4 w-4 transition-transform ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            </div>

                            {isExpanded && (
                              <ul className="ml-3 mt-1 space-y-0.5 border-l-2 border-[#DCE5E0] pl-2.5">
                                {cat.subGroups.map((sub) => {
                                  const isSubActive = isCatActive && selectedSub === sub.name;
                                  return (
                                    <li key={sub.name}>
                                      <button
                                        type="button"
                                        onClick={() => openCategory(cat.id, sub.name)}
                                        className={`flex w-full items-center justify-between gap-2 rounded px-2.5 py-1.5 text-left text-[13px] transition ${
                                          isSubActive
                                            ? 'bg-[#EAF4EF] font-bold text-[#0B4F3A]'
                                            : 'text-[#475569] hover:bg-[#F4F8F6] hover:text-[#0B4F3A]'
                                        }`}
                                      >
                                        <span className="leading-snug">{sub.name}</span>
                                        <span className="text-[11.5px] tabular-nums">
                                          {sub.count}
                                        </span>
                                      </button>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </aside>
              )}

              {/* Product List — Every product as ONE BIG single full-width frame */}
              <main className="min-w-0">
                {groupedResults.length === 0 ? (
                  <div className="rounded-2xl border border-[#E5EAE7] bg-white px-6 py-20 text-center">
                    <p className="text-2xl font-bold text-[#0F172A]">No matching products found</p>
                    <p className="mt-2 text-[16px] text-[#475569]">
                      Try another keyword or clear your search.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-6 rounded-md bg-[#0B4F3A] px-6 py-3 text-sm font-bold text-white hover:bg-[#073326]"
                    >
                      Clear Search
                    </button>
                  </div>
                ) : (
                  <div className="space-y-14">
                    {groupedResults.map((group) => (
                      <div key={`${group.categoryId}-${group.name}`}>
                        {!selectedSub && (
                          <div className="mb-7 border-b border-[#DCE5E0] pb-3.5 text-center">
                            {selectedCategory === 'all' && (
                              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0B4F3A]">
                                {group.categoryLabel}
                              </p>
                            )}
                            <h3
                              className="mt-1 text-2xl font-extrabold tracking-[-0.015em] text-[#0F172A] sm:text-3xl"
                              style={{ fontFamily: 'var(--font-editorial)' }}
                            >
                              {group.name}
                            </h3>
                            <p className="mt-1 text-[13.5px] font-semibold tabular-nums text-[#64748B]">
                              {group.items.length}{' '}
                              {group.items.length === 1 ? 'product' : 'products'}
                            </p>
                          </div>
                        )}

                        <div className="space-y-7">
                          {group.items.map((product) => (
                            <ProductFrame key={product.slug} product={product} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </main>
            </div>
          </section>
        )}
      </div>

      {/* Floating Left-Edge Open Sidebar Button (subcategory/category/all view when sidebar is closed) */}
      {!isDirectoryMode && !sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open categories sidebar"
          className="fixed left-0 top-1/2 z-40 flex -translate-y-1/2 items-center gap-2 rounded-r-xl border border-l-0 border-[#063225] bg-[#0B4F3A] px-3.5 py-3.5 text-[13.5px] font-bold text-white shadow-[0_10px_28px_rgba(6,33,24,0.28)] transition-all duration-200 hover:bg-[#063225] hover:pl-4.5 active:scale-[0.97]"
        >
          <PanelLeftOpen className="h-4.5 w-4.5 shrink-0" />
          <span className="hidden sm:inline">Categories</span>
        </button>
      )}

      {/* 2B. FOR MORE PRODUCTS — VISIT CHIMERTECH SHOP (Card with bg image & hover animation) */}
      <section className="bg-transparent px-4 pt-4 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="group relative overflow-hidden rounded-2xl bg-[#062118] text-white shadow-lg transition-all duration-300 ease-out hover:scale-[1.015] hover:shadow-[0_24px_50px_rgba(6,33,24,0.28)] active:scale-[1.01]">
            <img
              src="/images/heroes/amr-banner-bg.jpg"
              alt="Chimertech dairy health equipment and diagnostics on farm"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#041911]/95 via-[#072B1E]/80 to-[#072B1E]/38"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
              <div className="max-w-2xl">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#9EE2C3]">
                  Complete Online Storefront
                </p>
                <h2
                  className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  For more products, visit Chimertech Shop
                </h2>
                <p className="mt-3.5 text-[16px] leading-[1.7] text-[#E2EFE9]">
                  Browse our full catalog of dairy equipment, nutrition supplements, rapid test
                  kits, and veterinary essentials directly on the official Chimertech Shop.
                </p>
              </div>
              <a
                href="https://www.chimertech.shop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.05] hover:bg-[#138560] hover:text-white active:scale-[0.98] active:bg-[#138560] active:text-white"
              >
                Visit Chimertech Shop
                <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INSTITUTIONAL ENQUIRIES & TECHNICAL DOCUMENTATION — CARD WITH BG IMAGE & HOVER ANIMATION */}
      <section className="bg-white/10 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="group relative overflow-hidden rounded-2xl bg-[#062118] text-white shadow-lg transition-all duration-300 ease-out hover:scale-[1.015] hover:shadow-[0_24px_50px_rgba(6,33,24,0.28)] active:scale-[1.01]">
            <img
              src="/images/heroes/institutional-enquiries-bg.jpg"
              alt="Modern veterinary biotech research laboratory and institutional enquiries desk"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#041911]/95 via-[#072B1E]/82 to-[#072B1E]/45"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-14">
              <div className="max-w-2xl">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#9EE2C3]">
                  Bulk &amp; Institutional Support
                </p>
                <h2
                  className="mt-2.5 text-3xl font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Institutional enquiries &amp; technical documentation
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#E2EFE9]">
                  Contact our sales team for product datasheets, cooperative orders, or on-farm
                  demonstrations tailored to dairy farms, veterinary clinics, and milk unions.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/contact?type=product"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#0B4F3A] transition-all duration-200 hover:scale-[1.05] hover:bg-[#138560] hover:text-white active:scale-[0.98] active:bg-[#138560] active:text-white"
                >
                  Contact Sales
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/technology"
                  className="inline-flex items-center rounded-md border-2 border-white/75 bg-white/10 px-6 py-3.5 text-[14.5px] font-bold text-white backdrop-blur-sm transition-all duration-200 hover:scale-[1.05] hover:border-white hover:bg-white hover:text-[#0B4F3A] active:scale-[0.98] active:bg-white active:text-[#0B4F3A]"
                >
                  View Technology
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
