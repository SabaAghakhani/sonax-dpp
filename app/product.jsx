// app/product.jsx — hardcoded product for the ui-only branch
// This file replaces data.jsx in the ui-only branch.
// Edit this file to change what the presentation passport page shows.

window.SonaxData = {
  getLangs: () => ['en', 'de', 'ja', 'zh', 'es'],
};

window.SonaxProduct = {
  id: 'afcs-001',
  name: 'Active Foam Car Shampoo',
  sku: '03124000',
  volume: '1 L',
  category: 'Exterior · Wash',
  tagline: 'pH-neutral high-foam shampoo for a streak-free wash that protects existing gloss and wax layers.',
  image: 'https://media.hygi.eu/339772/image/116295_zoom_0@2x.jpg?cache=7463c8014ee161e534a7c3a6558887ea',
  co2Total: 1.84,
  co2Scopes: [
    { label: 'Raw materials', value: 0.92, color: '#4b8ef5' },
    { label: 'Production',    value: 0.48, color: '#e0a32e' },
    { label: 'Packaging',     value: 0.27, color: '#27c06a' },
    { label: 'Transport',     value: 0.17, color: '#e63329' },
  ],
  recycledContent: 35,
  recyclable: true,
  sustainNote: 'Bottle made from 35% post-consumer recycled HDPE. Fully recyclable and biodegradable surfactant system per OECD 301.',
  formulation: [
    { name: 'Water (Aqua)',           pct: 78, role: 'Base solvent' },
    { name: 'Anionic surfactants',    pct: 9,  role: 'Foaming & cleaning' },
    { name: 'Non-ionic surfactants',  pct: 6,  role: 'Wetting agent' },
    { name: 'Gloss polymers',         pct: 3,  role: 'Shine & protection' },
    { name: 'pH regulators',          pct: 2,  role: 'Buffer system' },
    { name: 'Fragrance & dye',        pct: 2,  role: 'Scent & colour' },
  ],
  packaging: [
    { name: 'Bottle', material: 'HDPE',    recyclable: true,  code: '02 HDPE' },
    { name: 'Cap',    material: 'PP',      recyclable: true,  code: '05 PP' },
    { name: 'Label',  material: 'PE film', recyclable: false, code: '—' },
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
  firstAid: 'In case of eye contact, rinse immediately with plenty of water for several minutes and seek medical advice. After skin contact, wash with soap and water.',
  companyDesc: 'Founded in 1950 in Neuburg an der Donau, SONAX is one of the world\'s leading brands for car care — present in over 100 countries, developed and made in Germany.',
  certifications: ['ISO 9001', 'ISO 14001', 'Made in Germany'],
};
