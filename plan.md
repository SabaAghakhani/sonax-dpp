# SONAX Digital Product Passport — Project Plan

## What are we building?

A **Digital Product Passport (DPP)** system for SONAX car care products.

Think of it like this: instead of a tiny printed label, every product gets a QR code. When a customer scans it, their phone shows a full digital data sheet for that product — what's in it, how much CO₂ it took to make, how to use it safely, and what can be recycled.

**Why does this exist?** The EU is rolling out mandatory Digital Product Passports for manufacturers (Regulation 2024/1781, part of the Ecodesign for Sustainable Products package). SONAX needs to get ahead of it.

---

## The two sides

### Side 1 — Admin Console (SONAX staff only)
An internal web tool where SONAX product managers:
- Create and edit product data (CO₂ footprint, ingredients, packaging, safety info)
- Publish products (marks them "live")
- Generate and download QR codes to put on labels and packaging

### Side 2 — Digital Product Passport (anyone with a phone)
A mobile-optimised web page that opens when a customer scans the QR code.
Five tabs:
1. **Overview** — CO₂ footprint breakdown, recycled content, packaging recyclability
2. **Formula** — full ingredient list with percentages and roles
3. **How to use** — step-by-step directions (interactive checklist)
4. **Safety** — GHS hazard and precautionary statements, first aid
5. **Company** — about SONAX, certifications

Languages: English, German, Japanese, Chinese (Simplified), Spanish.

---

## The clever bit — no server needed

Product data is encoded directly into the QR code URL. When someone scans the code, all the product data comes with the URL. No server request, no loading from a database.

```
Admin publishes product
        ↓
Product data → compressed into URL-safe base64
        ↓
QR code = https://sonax-dpp.appspot.com?dpp=eyJpZCI6Im...
        ↓
Customer scans QR on phone
        ↓
Browser decodes data from URL
        ↓
Passport page renders instantly — no server call
```

This works for a prototype. In production (Phase 2), you'd replace this with a proper backend and serve product data by ID.

---

## Tech Stack — ELI18

### React 18
**What it is:** A JavaScript library by Meta for building user interfaces.

**How it works:** You write components (reusable UI blocks like `<Dashboard>`, `<Landing>`, `<Qr>`). React keeps track of what needs to update when data changes — you don't manually touch the HTML.

**ELI18:** Like LEGO bricks for web pages. Each component is a brick. You compose them into the full UI. When data changes, React figures out what to redraw.

---

### Babel Standalone
**What it is:** A JavaScript compiler that runs inside the browser.

**How it works:** React code is written in JSX — a syntax that mixes HTML-like tags into JavaScript (`<div className="card">` inside a `.js` file). Browsers can't run JSX natively. Babel converts it to plain JavaScript at runtime.

**ELI18:** Like having a live translator in the browser. Babel reads your fancy React code and silently converts it to normal JavaScript the browser understands.

**Key constraint:** This project uses Babel standalone — no offline compilation, no build command. You edit a `.jsx` file, refresh the browser, and see the change immediately. The trade-off is a slightly slower initial load (each file is a separate download and compile).

---

### No bundler (intentional)
**What it means:** Normally React apps use tools like Webpack or Vite to combine all your files into one optimised bundle. This project skips that entirely.

**Why:** Prototype speed. Zero setup. Edit a file → refresh → done.

**Trade-off:** In production you'd add a build step for faster load times and easier dependency management.

---

### qrcodejs
**What it is:** A small library that generates QR codes as images inside the browser.

**How it's used:** The admin console calls `new QRCode(element, { text: url, ... })` and gets a scannable QR code in the page, ready to download as a PNG.

---

### LocalStorage
**What it is:** The browser's built-in key-value store. Like a tiny database that lives in your browser, persists between page refreshes, but is private to that device.

**How it's used:** All product data the admin creates is stored in `localStorage['sonax_products_v2']`. No external database exists in this prototype.

**Limitation:** Data is per-device. That's fine for the admin console (one admin machine). The customer's passport data doesn't come from localStorage — it comes decoded from the QR URL.

---

### Google App Engine (main branch)
**What it is:** Google's Platform-as-a-Service for hosting web apps. Serves the files over HTTPS from Google's infrastructure.

**Why App Engine over Firebase Hosting:** Pure Google Cloud, no Firebase SDK, same GCP project, same billing.

**How deployment works:** Run `gcloud app deploy` in the project directory. It reads `app.yaml`, uploads the files, and serves them as a static website.

**URL:** `https://sonax-dpp.appspot.com`
**Region:** `europe-west3` (Frankfurt, Germany — closest to Neuburg an der Donau)

---

### Vercel (ui-only branch)
**What it is:** A frontend hosting platform that deploys straight from GitHub in seconds.

**Why Vercel for the ui branch:** Zero config for static sites, instant preview URLs, easy to share with stakeholders.

**What's deployed:** Only the DPP passport page with hardcoded product data. No admin console. Stakeholders see exactly what a customer would see after scanning a QR code.

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 SONAX ADMIN (browser)                        │
│                                                              │
│   console.html → loads 17 scripts in order                  │
│                                                              │
│   ┌─────────────────────────────────────────────────────┐   │
│   │                 Admin Console                        │   │
│   │                                                      │   │
│   │  Products → Editor → Publish                        │   │
│   │                          ↓                          │   │
│   │          productUrl(product)                        │   │
│   │          slimProduct → JSON → base64url             │   │
│   │          → https://domain/?dpp=<base64>             │   │
│   └──────────────────────────┬──────────────────────────┘   │
│                              │                               │
│                 QR code printed on label                     │
└──────────────────────────────┼──────────────────────────────┘
                               │
                    [Customer scans QR]
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│              Google App Engine                               │
│          sonax-dpp.appspot.com                               │
│                                                              │
│  / → index.html → redirect → console.html?dpp=...           │
│  Boot router detects ?dpp= → decode → render Landing         │
└─────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│           CUSTOMER PHONE                                     │
│                                                              │
│   ┌──────────────────────────────────────────────────┐      │
│   │  SONAX · DIGITAL PRODUCT PASSPORT  [English ▾]   │      │
│   │  ────────────────────────────────────────────    │      │
│   │  [Exterior · Wash]                               │      │
│   │  Active Foam Car Shampoo                         │      │
│   │                                                  │      │
│   │  Overview | Formula | How to use | Safety | Co.  │      │
│   │  ────────────────────────────────────────────    │      │
│   │  ◉ Carbon footprint: 1.84 kg CO₂e               │      │
│   │  35% recycled content · Recyclable packaging     │      │
│   └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow (QR encoding)

```
product object (in localStorage)
        │
        ▼
slimProduct(p)          strip: image dataURL, handle, status, updatedAt
        │               keep: all data Landing.jsx needs to render
        ▼
JSON.stringify(slim)    → plain JSON string
        │
        ▼
TextEncoder().encode()  → Uint8Array (unicode-safe byte conversion)
        │
        ▼
btoa(bytes)             → base64 string
        │
        ▼
URL-safe transform      + → -   / → _   trailing = stripped
        │
        ▼
https://domain/?dpp=<b64>   ← this is what the QR code contains
```

Decoding is the exact reverse: `atob → TextDecoder → JSON.parse → product object`.

---

## File Structure

```
Sonax Product/
├── console.html          main app HTML — loads all 17 scripts in order
├── index.html            root redirect (main) / passport page (ui-only)
├── app.yaml              App Engine static hosting config
├── tweaks-panel.jsx      design control panel (accent colour, radius, hero layout)
├── app/
│   ├── data.jsx          product model, seed catalog, QR URL builder, localStorage
│   ├── i18n.jsx          5-language translations (EN/DE/JA/ZH/ES)
│   ├── icons.jsx         all SVG icons, ProductImage, Toggle, Field, StatusBadge
│   ├── Qr.jsx            QR code renderer + phone frame component
│   ├── Landing.jsx       consumer-facing passport (5 tabs, multilingual)
│   ├── App.jsx           app shell + boot router (key: detects ?dpp=)
│   ├── Dashboard.jsx     product grid with search, KPI cards
│   ├── Editor.jsx        product data editor form
│   ├── Publish.jsx       QR code share/download screen
│   ├── QrCodes.jsx       QR code gallery (all products)
│   ├── Settings.jsx      console configuration (base URL, languages, org)
│   ├── Sustainability.jsx CO₂ analytics and recycled content charts
│   └── product.jsx       (ui-only branch only) hardcoded product data
├── .claude/
│   ├── logs/CHANGES.md           change log — append after every session
│   ├── logs/DEPLOY_HISTORY.md    deploy log — append after every deploy
│   └── architecture/SYSTEM_ARCHITECTURE.md  living architecture doc
├── CLAUDE.md             instructions for Claude in future sessions
├── plan.md               this file
└── .gitignore
```

---

## Branch Strategy

| Branch | Contains | Deployed to | URL |
|--------|---------|------------|-----|
| `main` | Full admin console + DPP viewer | Google App Engine | `sonax-dpp.appspot.com` |
| `ui-only` | DPP passport page only, hardcoded product, no admin | Vercel | *(Vercel URL after deploy)* |

---

## Roadmap

### Phase 1 — Prototype ✅ (current)
- Admin console: create, edit, publish products
- QR code generation (data embedded in URL)
- Digital Product Passport page (5 tabs, 5 languages)
- Deployed to Google App Engine
- UI-only branch on Vercel for stakeholder presentation

### Phase 2 — Production MVP
- [ ] Backend API (Cloud Run or Cloud Functions)
- [ ] Real database (Firestore or Cloud SQL)
- [ ] Admin authentication (Firebase Auth or Google SSO)
- [ ] Custom domain: `dpp.sonax.com`
- [ ] Analytics: real QR scan counts (GA4 or custom events)
- [ ] Product image hosting (Cloud Storage)

### Phase 3 — Scale
- [ ] Multi-product QR campaigns (batch print)
- [ ] ERP integration (auto-sync product data via API)
- [ ] Regulatory compliance export (PDF, XML for EU submission)
- [ ] Blockchain attestation for tamper-proof compliance records
- [ ] Multi-tenant support (other brands under same platform)
