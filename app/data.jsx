// app/data.jsx — product data model, seed catalog, persistence helpers
const STORE_KEY = 'sonax_products_v2';

const slugify = (s) =>
  (s || 'product')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40);

const uid = () => Math.random().toString(36).slice(2, 8);

const BASE_URL = 'https://dpp.sonax.com/p/';
const ALL_LANGS = ['en', 'de', 'ja', 'zh', 'es'];

function getBase() {
  try { return localStorage.getItem('sonax_base') || BASE_URL; } catch (e) { return BASE_URL; }
}
function setBase(v) {
  try { localStorage.setItem('sonax_base', v); } catch (e) {}
}
function getLangs() {
  try {
    const r = localStorage.getItem('sonax_langs');
    const arr = r ? JSON.parse(r) : null;
    if (Array.isArray(arr) && arr.length) return arr;
  } catch (e) {}
  return ALL_LANGS.slice();
}
function setLangs(arr) {
  try { localStorage.setItem('sonax_langs', JSON.stringify(arr)); } catch (e) {}
}

function slimProduct(p) {
  // Strip image (dataURL is too large for a QR code) and admin-only fields
  return {
    id: p.id,
    name: p.name,
    sku: p.sku || '',
    volume: p.volume || '',
    category: p.category || '',
    tagline: p.tagline || '',
    co2Total: p.co2Total,
    co2Scopes: p.co2Scopes,
    recycledContent: p.recycledContent,
    recyclable: !!p.recyclable,
    sustainNote: p.sustainNote || '',
    formulation: p.formulation || [],
    packaging: p.packaging || [],
    usage: p.usage || [],
    signalWord: p.signalWord || '',
    hStatements: p.hStatements || [],
    pStatements: p.pStatements || [],
    firstAid: p.firstAid || '',
    companyDesc: (p.companyDesc || '').slice(0, 160),
    certifications: p.certifications || [],
  };
}

function productUrl(p) {
  const base = getBase().replace(/[?#].*$/, '');
  try {
    const json = JSON.stringify(slimProduct(p));
    const bytes = new TextEncoder().encode(json);
    const b64 = btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return base + '?dpp=' + b64;
  } catch (e) {
    return base + '?id=' + p.id;
  }
}

// Fill any partial seed with a complete, renderable shape.
function makeProduct(partial) {
  const id = partial.id || uid();
  const base = {
    id,
    handle: slugify(partial.name || 'product') + '-' + id.slice(0, 4),
    name: 'Untitled Product',
    sku: '00000000',
    volume: '1 L',
    category: 'Exterior · Wash',
    status: 'Draft',
    tagline: '',
    image: null, // dataURL when uploaded, else placeholder
    co2Total: 1.5,
    co2Scopes: [
      { label: 'Raw materials', value: 0.8, color: '#4b8ef5' },
      { label: 'Production', value: 0.35, color: '#e0a32e' },
      { label: 'Packaging', value: 0.2, color: '#27c06a' },
      { label: 'Transport', value: 0.15, color: '#e63329' },
    ],
    recycledContent: 30,
    recyclable: true,
    sustainNote:
      'Developed and produced in Germany under ISO 14001 environmental management.',
    formulation: [
      { name: 'Water (Aqua)', pct: 80, role: 'Base solvent' },
      { name: 'Surfactants', pct: 12, role: 'Cleaning agents' },
      { name: 'Additives', pct: 8, role: 'Performance & scent' },
    ],
    packaging: [
      { name: 'Bottle', material: 'HDPE', recyclable: true, code: '02 HDPE' },
      { name: 'Cap', material: 'PP', recyclable: true, code: '05 PP' },
      { name: 'Label', material: 'PE film', recyclable: false, code: '—' },
    ],
    usage: [
      'Rinse the surface with water to remove loose dirt.',
      'Apply product as directed.',
      'Work in and rinse thoroughly.',
      'Dry with a clean microfiber cloth.',
    ],
    signalWord: 'Warning',
    hStatements: ['H319 – Causes serious eye irritation.'],
    pStatements: [
      'P264 – Wash hands thoroughly after handling.',
      'P280 – Wear eye protection / face protection.',
    ],
    firstAid:
      'In case of eye contact, rinse immediately with plenty of water and seek medical advice.',
    companyDesc:
      'Founded in 1950 in Neuburg an der Donau, SONAX is one of the world’s leading brands for car care — present in over 100 countries, developed and made in Germany.',
    certifications: ['ISO 9001', 'ISO 14001', 'Made in Germany'],
    updatedAt: Date.now(),
  };
  return Object.assign(base, partial, { id });
}

const SEED = [
  makeProduct({
    name: 'Active Foam Car Shampoo',
    sku: '03124000',
    volume: '1 L',
    category: 'Exterior · Wash',
    status: 'Published',
    tagline:
      'pH-neutral high-foam shampoo for a streak-free wash that protects existing gloss and wax layers.',
    co2Total: 1.84,
    co2Scopes: [
      { label: 'Raw materials', value: 0.92, color: '#4b8ef5' },
      { label: 'Production', value: 0.48, color: '#e0a32e' },
      { label: 'Packaging', value: 0.27, color: '#27c06a' },
      { label: 'Transport', value: 0.17, color: '#e63329' },
    ],
    recycledContent: 35,
    recyclable: true,
    sustainNote:
      'Bottle made from 35% post-consumer recycled HDPE. Fully recyclable and biodegradable surfactant system per OECD 301.',
    formulation: [
      { name: 'Water (Aqua)', pct: 78, role: 'Base solvent' },
      { name: 'Anionic surfactants', pct: 9, role: 'Foaming & cleaning' },
      { name: 'Non-ionic surfactants', pct: 6, role: 'Wetting agent' },
      { name: 'Gloss polymers', pct: 3, role: 'Shine & protection' },
      { name: 'pH regulators', pct: 2, role: 'Buffer system' },
      { name: 'Fragrance & dye', pct: 2, role: 'Scent & colour' },
    ],
    usage: [
      'Rinse the vehicle with water to remove loose dirt and dust.',
      'Add 1–2 capfuls (20–40 ml) to a bucket of warm water.',
      'Wash top-down using a soft wash mitt, rinsing the mitt often.',
      'Rinse the vehicle thoroughly with clean water.',
      'Dry with a microfiber cloth for a streak-free, glossy finish.',
    ],
    signalWord: 'Warning',
    hStatements: [
      'H319 – Causes serious eye irritation.',
      'H315 – Causes skin irritation.',
    ],
    pStatements: [
      'P264 – Wash hands thoroughly after handling.',
      'P280 – Wear eye protection / face protection.',
      'P305+P351+P338 – IF IN EYES: Rinse cautiously with water for several minutes.',
    ],
    firstAid:
      'In case of eye contact, rinse immediately with plenty of water for several minutes and seek medical advice. After skin contact, wash with soap and water.',
  }),
  makeProduct({
    name: 'Polymer Net Shield',
    sku: '02233000',
    volume: '340 ml',
    category: 'Exterior · Protect',
    status: 'Published',
    tagline:
      'Long-life polymer sealant delivering up to 6 months of hydrophobic gloss protection in a single layer.',
    co2Total: 2.41,
    recycledContent: 20,
    category2: 'Protect',
  }),
  makeProduct({
    name: 'Upholstery & Alcantara Cleaner',
    sku: '02063000',
    volume: '400 ml',
    category: 'Interior · Clean',
    status: 'Draft',
    tagline:
      'Active-foam cleaner that lifts dirt from fabric, Alcantara and carpets without leaving residue.',
    co2Total: 1.62,
    recycledContent: 25,
  }),
  makeProduct({
    name: 'Wheel Cleaner Full Effect',
    sku: '02303000',
    volume: '750 ml',
    category: 'Exterior · Wheels',
    status: 'Published',
    tagline:
      'Acid-free, colour-indicating wheel cleaner that dissolves brake dust and bleeds on contact.',
    co2Total: 2.05,
    recycledContent: 30,
  }),
  makeProduct({
    name: 'Glass Cleaner Pro',
    sku: '03384000',
    volume: '500 ml',
    category: 'Glass · Clean',
    status: 'Draft',
    tagline:
      'Ammonia-free formula for crystal-clear, smear-free glass and mirrors inside and out.',
    co2Total: 1.19,
    recycledContent: 40,
  }),
];

function loadProducts() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length) return arr;
    }
  } catch (e) {}
  return SEED.map((p) => ({ ...p }));
}

function saveProducts(products) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(products));
  } catch (e) {}
}

function blankProduct() {
  return makeProduct({
    name: 'New Product',
    sku: '',
    status: 'Draft',
    tagline: '',
  });
}

function resetProducts() {
  try { localStorage.removeItem(STORE_KEY); } catch (e) {}
  return SEED.map((p) => ({ ...p }));
}

Object.assign(window, {
  SonaxData: {
    loadProducts,
    saveProducts,
    makeProduct,
    blankProduct,
    resetProducts,
    productUrl,
    slugify,
    BASE_URL,
    ALL_LANGS,
    getBase,
    setBase,
    getLangs,
    setLangs,
  },
});
