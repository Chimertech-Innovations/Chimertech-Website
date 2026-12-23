// Product catalog & categories data
// Owner: Tarakesh (Products, Product Categories, Product Information, Technology)
// Note: Corporate website only — no cart, checkout, or pricing/payment logic.

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'diagnostics', label: 'Diagnostics & Devices' },
  { id: 'udder-care', label: 'Mastitis & Udder Hygiene' },
  { id: 'breeding', label: 'Breeding & Farm Equipment' },
];

export const PRODUCTS = [
  {
    slug: 'quadmastest',
    name: 'Quadmastest',
    category: 'diagnostics',
    categoryLabel: 'Diagnostics & Devices',
    badge: 'Flagship Innovation',
    tagline: 'India’s first reagent-free, quarter-specific subclinical mastitis detection device.',
    summary:
      'Detects subclinical mastitis at ~200,000 somatic cells/mL in seconds without chemicals or consumables, helping dairy farmers prevent 50–80% of hidden milk losses.',
    description:
      'Quadmastest is a rugged, handheld point-of-care diagnostic device built for dairy farms, veterinary clinics, and milk collection centers. By analyzing each udder quarter individually without chemical reagents, it enables routine herd screening at near-zero operating cost.',
    highlights: [
      '100% reagent-free and consumable-free operation',
      'Individual four-quarter screening to pinpoint infected teats',
      'Rapid readings in ~10 seconds with ~98.6% accuracy',
      'Available in Standard and Pro variants (with thermal printer & data sync)',
    ],
    specifications: [
      { label: 'Detection Target', value: 'Subclinical & Clinical Mastitis (~200,000 SCC/mL)' },
      { label: 'Test Time', value: '10 seconds per sample' },
      { label: 'Consumables', value: 'None (Reagent-Free)' },
      { label: 'Accuracy', value: '~98.6% mapped against standard SCC' },
      { label: 'Testing Mode', value: 'Quarter-specific (4 udder quarters)' },
      { label: 'Ideal For', value: 'Dairy Farms, Milk Cooperatives, Veterinarians' },
    ],
    benefits: [
      'Prevents 50–80% of hidden milk yield drop from subclinical infections',
      'Eliminates recurring expenditure on chemical test reagents',
      'Reduces unnecessary antibiotic use and protects milk quality',
    ],
  },
  {
    slug: 'pregkine',
    name: 'PregKine Rapid Test Kit',
    category: 'diagnostics',
    categoryLabel: 'Diagnostics & Devices',
    badge: 'Rapid IVD',
    tagline: 'Point-of-care bovine pregnancy rapid diagnostic test kit for early herd planning.',
    summary:
      'Fast, accurate, non-invasive on-farm pregnancy screening that shortens calving intervals and improves dairy herd reproductive efficiency.',
    description:
      'PregKine empowers dairy farmers and field veterinarians to verify bovine pregnancy rapidly on the farm without waiting for distant laboratory turnaround. Early confirmation enables timely nutrition adjustments and re-breeding decisions.',
    highlights: [
      'Fast visual readout suitable for field conditions',
      'High sensitivity and specificity for early gestation',
      'Minimal training required for farm staff and para-vets',
      'Stable room-temperature storage for rural distribution',
    ],
    specifications: [
      { label: 'Application', value: 'Early Bovine Pregnancy Screening' },
      { label: 'Format', value: 'Point-of-Care Lateral Flow Rapid Kit' },
      { label: 'Turnaround Time', value: 'Under 15 minutes' },
      { label: 'Storage', value: 'Ambient temperature (2°C – 30°C)' },
    ],
    benefits: [
      'Reduces open days and improves herd calving interval',
      'Cuts feed waste on non-pregnant animals',
      'Supports scalable reproductive management across cooperatives',
    ],
  },
  {
    slug: 'cmt-kits',
    name: 'California Mastitis Test (CMT) Kit',
    category: 'diagnostics',
    categoryLabel: 'Diagnostics & Devices',
    badge: 'Field Screening',
    tagline: 'Reliable paddle-and-reagent screening kit for quick somatic cell count checks.',
    summary:
      'A proven, economical screening kit designed for routine udder health checks alongside digital monitoring.',
    description:
      'Chimertech’s CMT Kit includes a durable four-well test paddle and standardized reagent formulation for visual estimation of elevated somatic cell counts at the farm gate.',
    highlights: [
      'Four-chamber ergonomic paddle for simultaneous quarter checks',
      'Clear gel-reaction indicator for rapid visual grading',
      'Cost-effective entry-level screening for smallholders',
    ],
    specifications: [
      { label: 'Kit Contents', value: '4-Well CMT Paddle + Standardized Reagent' },
      { label: 'Screening Method', value: 'Visual viscosity / gel reaction' },
      { label: 'Ideal For', value: 'Smallholder Dairy Farms & Field Camps' },
    ],
    benefits: [
      'Immediate awareness of elevated somatic cell counts',
      'Easy to carry in veterinary field kits',
      'Complements digital diagnostics in large screening drives',
    ],
  },
  {
    slug: 'mastoveda',
    name: 'Mastoveda',
    category: 'udder-care',
    categoryLabel: 'Mastitis & Udder Hygiene',
    badge: 'Polyherbal Formula',
    tagline: 'Polyherbal anti-inflammatory udder care spray for rapid recovery without antibiotics.',
    summary:
      'Scientifically formulated herbal topical solution that soothes udder inflammation and supports mastitis recovery while combating antimicrobial resistance.',
    description:
      'Mastoveda combines validated botanical extracts to reduce udder swelling, tenderness, and microbial load naturally. Designed as a farmer-friendly spray, it leaves zero antibiotic residue in milk.',
    highlights: [
      'Zero antibiotic residue — no milk discard period',
      'Fast-acting anti-inflammatory and antimicrobial botanicals',
      'Easy spray application reduces stress on lactating cattle',
    ],
    specifications: [
      { label: 'Formulation', value: 'Polyherbal Topical Spray' },
      { label: 'Milk Withdrawal', value: 'Zero withdrawal period' },
      { label: 'Use Case', value: 'Supportive care for subclinical & clinical mastitis' },
    ],
    benefits: [
      'Protects milk purity and prevents AMR development',
      'Supports faster return to peak milk yield',
      'Safe for daily application during lactation',
    ],
  },
  {
    slug: 'finekine',
    name: 'FineKine Teat Sealant',
    category: 'udder-care',
    categoryLabel: 'Mastitis & Udder Hygiene',
    badge: 'Post-Milking Shield',
    tagline: 'Protective barrier teat dip and sealant to block mastitis-causing pathogens.',
    summary:
      'Forms a breathable protective film over the teat canal post-milking when the sphincter remains open and vulnerable to environmental bacteria.',
    description:
      'FineKine is engineered for post-milking biosecurity. Its skin-conditioning barrier seals out barn pathogens while keeping teat skin supple and free from cracking.',
    highlights: [
      'Creates a visible, protective post-milking barrier film',
      'Enriched with emollients to prevent dry or chapped teats',
      'Suitable for both manual and machine-milking parlors',
    ],
    specifications: [
      { label: 'Application Stage', value: 'Post-Milking Teat Dip / Sealant' },
      { label: 'Action', value: 'Physical barrier + gentle antimicrobial protection' },
      { label: 'Skin Care', value: 'Contains conditioning emollients' },
    ],
    benefits: [
      'Dramatically reduces new intramammary infections',
      'Improves teat-end score and milking comfort',
      'Easy integration into daily parlor SOPs',
    ],
  },
  {
    slug: 'moofoam',
    name: 'MooFoam & Iogiene Udder Care',
    category: 'udder-care',
    categoryLabel: 'Mastitis & Udder Hygiene',
    badge: 'Pre-Milking Hygiene',
    tagline: 'Foam-based udder wash and iodine teat dip system for clean milk production.',
    summary:
      'Complete pre- and post-milking hygiene solutions that lift organic debris gently and sanitize teats before cluster attachment.',
    description:
      'MooFoam generates rich cleansing foam that softens dirt and prepares teats for hygienic milking, while Iogiene delivers trusted broad-spectrum iodine sanitation for high-yield dairy operations.',
    highlights: [
      'Rich foaming action minimizes water usage and dripping',
      'Gentle pH-balanced formula safe for frequent daily milking',
      'Supports clean milk production (CMP) standards',
    ],
    specifications: [
      { label: 'System', value: 'Pre-milking Foam Wash (MooFoam) + Iodine Dip (Iogiene)' },
      { label: 'Target', value: 'Clean Milk Production & Biosecurity' },
      { label: 'Compatibility', value: 'Hand milking & automated milking parlors' },
    ],
    benefits: [
      'Lowers total bacterial count (TBC) in bulk milk',
      'Stimulates milk let-down gently before milking',
      'Standardizes hygiene across farm workers',
    ],
  },
  {
    slug: 'rfid-farm-equipment',
    name: 'RFID Identification & Precision Breeding Tools',
    category: 'breeding',
    categoryLabel: 'Breeding & Farm Equipment',
    badge: 'Smart Herd Tech',
    tagline: 'RFID ear tags, handheld readers, and digital AI guns for modern herd traceability.',
    summary:
      'Hardware essentials that link individual animal identity to digital health, breeding, and diagnostic records across the iHerd and PashuX platforms.',
    description:
      'Accurate individual animal identification is the foundation of precision dairy farming. Chimertech supplies ISO-compliant RFID ear tags, rugged handheld readers, digital artificial insemination guns, and mastitis milking-line indicators.',
    highlights: [
      'Tamper-resistant RFID ear tags built for Indian farm conditions',
      'Seamless sync with iHerd and PashuX herd health records',
      'Precision digital AI guns to improve conception rates',
    ],
    specifications: [
      { label: 'Identification', value: 'ISO 11784/11785 RFID Ear Tags & Handheld Readers' },
      { label: 'Breeding Tech', value: 'Digital Artificial Insemination (AI) Guns' },
      { label: 'Platform Sync', value: 'Compatible with iHerd & PashuX' },
    ],
    benefits: [
      'Enables lifetime health and yield traceability per animal',
      'Eliminates manual record-keeping errors on large farms',
      'Improves artificial insemination accuracy and herd genetics',
    ],
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}
