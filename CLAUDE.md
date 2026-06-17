# SONAX Digital Product Passport — CLAUDE.md

## What this project is

A two-sided system for SONAX car care products:
- **Admin Console** (`main` branch): SONAX staff create products, publish them, generate QR codes
- **Passport Viewer** (`ui-only` branch / any device): customers scan QR codes and see the product's Digital Product Passport

The DPP regulation (EU 2024/1781) requires manufacturers to provide structured product information. This prototype demonstrates the end-to-end flow: admin creates product → generates QR → stakeholder scans → sees passport.

---

## CRITICAL: No build step

This is a **no-bundler React 18 app**. There is no npm, no Webpack, no Vite, no build command.

- All `.jsx` files are loaded as `<script type="text/babel" src="...">` via Babel standalone's XHR loader
- Babel compiles JSX to JS **in the browser at runtime**
- Files must be served over **HTTP/HTTPS** — Chrome blocks Babel's XHR on `file://` protocol
- Every component file ends with `Object.assign(window, { ComponentName })` — this is the module system

**Never add a build step, package.json, or bundler config unless explicitly instructed and agreed.**

---

## Script load order (console.html)

Order is strict — each file depends on the globals set by the files above it:

```
1. qrcode.min.js          (CDN - must be FIRST, sets window.QRCode)
2. react.development.js   (CDN)
3. react-dom.development.js (CDN)
4. babel.min.js           (CDN)
5. tweaks-panel.jsx       → window: useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakSlider
6. app/data.jsx           → window: SonaxData (loadProducts, saveProducts, productUrl, ...)
7. app/i18n.jsx           → window: SonaxI18n (LANGS, t, tr, trCategory)
8. app/icons.jsx          → window: Icon, ImagePlaceholder, ProductImage, Toggle, Field, StatusBadge
9. app/Qr.jsx             → window: Qr, PhoneFrame
10. app/Landing.jsx        → window: Landing
11. app/Dashboard.jsx      → window: Dashboard, StatusBadge
12. app/Editor.jsx         → window: Editor
13. app/Publish.jsx        → window: Publish
14. app/QrCodes.jsx        → window: QrCodes
15. app/Sustainability.jsx → window: Sustainability
16. app/Settings.jsx       → window: Settings
17. app/App.jsx            → LAST — mounts ReactDOM root, runs boot router
```

---

## Key architectural patterns

### Boot router (App.jsx)
```js
// On page load, checks for ?dpp= query param:
// - Present: decode base64url → product JSON → render <Landing product={...} /> standalone
// - Absent: render full admin <App />
```

### QR URL encoding (data.jsx)
```js
slimProduct(p)              // strip image dataURL (too large for QR)
  → JSON.stringify
  → TextEncoder().encode()  // unicode-safe
  → btoa()
  → URL-safe base64         // + → -, / → _, strip trailing =
  → base + '?dpp=' + b64   // full QR URL
```
Decode is the reverse in App.jsx boot router using `atob` + `TextDecoder`.

### Global pattern
Every file uses `Object.assign(window, { ... })` at the end — no ES modules, no imports.

### Settings — base URL
The `sonax_base` localStorage key controls what domain QR codes point to.
- Default (fallback): `https://dpp.sonax.com/p/` (placeholder — will not work)
- **Must be set** to the live deployment URL in Settings → "Public passport domain" before generating QR codes.
- App Engine: `https://sonax-dpp.appspot.com`
- Vercel (ui-only): set to ui-only Vercel URL

---

## Branch strategy

| Branch | Purpose | Hosting | Entry point |
|--------|---------|---------|-------------|
| `main` | Full admin console + DPP viewer | Google App Engine | `index.html` → `console.html` |
| `ui-only` | DPP passport page only, hardcoded product | Vercel | `index.html` (direct render) |

---

## Deployment

### App Engine (main branch)
```powershell
gcloud config set project sonax-dpp
gcloud app deploy
```
Config: `app.yaml` — static file handler, region `europe-west3` (Frankfurt).
Live URL: `https://sonax-dpp.appspot.com`
Requires: billing account linked at `console.cloud.google.com/billing`

### Vercel (ui-only branch)
1. Connect GitHub repo to Vercel
2. Select branch: `ui-only`
3. Framework preset: **Other** (no build)
4. Build command: *(leave empty)*
5. Output directory: `.`
6. Deploy

---

## Traceability — mandatory logging

Every session that makes changes must append to these files:

### `.claude/logs/CHANGES.md`
Log every change: date, what, why, files affected.

### `.claude/logs/DEPLOY_HISTORY.md`
Log every deployment: date, branch, URL, command, result.

### `.claude/architecture/SYSTEM_ARCHITECTURE.md`
Update whenever the architecture changes (new components, new data flows, new branches, new hosting).

**After any session with changes, update CHANGES.md before closing.**
**After any deployment, update DEPLOY_HISTORY.md.**
**If architecture changes, update SYSTEM_ARCHITECTURE.md.**

---

## File map

```
Sonax Product/
├── CLAUDE.md                    ← you are here
├── plan.md                      ← ELI18 project plan, architecture, roadmap
├── .gitignore
├── console.html                 ← main app HTML (loads all scripts in order)
├── index.html                   ← root redirect (main) / passport page (ui-only)
├── app.yaml                     ← App Engine config (main branch only)
├── tweaks-panel.jsx             ← real-time design control panel
├── app/
│   ├── data.jsx                 ← product model, seed data, localStorage, QR URL builder
│   ├── i18n.jsx                 ← 5-language translations (EN/DE/JA/ZH/ES)
│   ├── icons.jsx                ← SVG icons, ProductImage, Toggle, Field, StatusBadge
│   ├── Qr.jsx                   ← QR code renderer (qrcodejs wrapper), PhoneFrame
│   ├── Landing.jsx              ← consumer-facing passport page (5 tabs)
│   ├── App.jsx                  ← app shell, boot router, state, navigation
│   ├── Dashboard.jsx            ← product grid + search + KPIs
│   ├── Editor.jsx               ← product data editor form
│   ├── Publish.jsx              ← QR code share/download screen
│   ├── QrCodes.jsx              ← QR code gallery (all products)
│   ├── Settings.jsx             ← console configuration
│   ├── Sustainability.jsx       ← CO₂ analytics view
│   └── product.jsx              ← (ui-only branch only) hardcoded product data
├── uploads/                     ← user-uploaded product images (gitignored)
└── .claude/
    ├── logs/
    │   ├── CHANGES.md           ← change log
    │   └── DEPLOY_HISTORY.md    ← deploy history
    └── architecture/
        └── SYSTEM_ARCHITECTURE.md ← living architecture document
```

---

## Data model (product object)

```js
{
  id: string,           // random 6-char uid
  handle: string,       // url-safe slug
  name: string,
  sku: string,
  volume: string,       // e.g. '1 L', '340 ml'
  category: string,     // e.g. 'Exterior · Wash'
  status: 'Draft' | 'Published',
  tagline: string,
  image: string | null, // dataURL or null — NEVER encoded into QR
  co2Total: number,     // kg CO₂e
  co2Scopes: [{ label, value, color }],
  recycledContent: number, // percentage
  recyclable: boolean,
  sustainNote: string,
  formulation: [{ name, pct, role }],
  packaging: [{ name, material, recyclable, code }],
  usage: string[],
  signalWord: string,
  hStatements: string[],
  pStatements: string[],
  firstAid: string,
  companyDesc: string,  // truncated to 160 chars in slimProduct
  certifications: string[],
  updatedAt: number,    // Date.now()
}
```

---

## Conventions

- **No comments** except for non-obvious constraints or workarounds
- **No cleanup beyond the task** — fix the bug, don't refactor unrelated code
- **No new abstractions** without explicit agreement
- **CSS is in `console.html`** `<style>` block — not in separate files
- **Seed data is in `data.jsx`** `SEED` array — the 5 demo products
- **Translations are in `i18n.jsx`** — add new strings to both `SONAX_LABELS` (keyed) and `SONAX_CONTENT` (source-string keyed)
