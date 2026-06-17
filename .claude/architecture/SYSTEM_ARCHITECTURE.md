# System Architecture

Keep this file up to date whenever the architecture changes.
**Last updated:** 2026-06-17

---

## Overview

SONAX Digital Product Passport (DPP) — a two-sided system:
1. **Admin Console** (producer-facing): SONAX staff create/edit products and generate QR codes
2. **Passport Viewer** (consumer-facing): customers scan QR codes and see the product passport

The key architectural decision is **no backend**: product data is encoded directly into the QR code URL as URL-safe base64 JSON. Data travels with the QR code — no server, no database query, no sync.

---

## Component Map

```
┌─────────────────────────────────────────────────────────────┐
│                    ADMIN DEVICE (browser)                    │
│                                                              │
│  console.html (entry point)                                  │
│  └── Loads scripts in order:                                 │
│      qrcode.min.js → React/ReactDOM/Babel → tweaks-panel    │
│      → data → i18n → icons → Qr → Landing                   │
│      → Dashboard → Editor → Publish → QrCodes               │
│      → Sustainability → Settings → App (last, mounts root)  │
│                                                              │
│  App.jsx (boot router + state)                               │
│  ├── Boot: checks ?dpp= → Landing OR → App                  │
│  ├── Sidebar (navigation)                                    │
│  ├── Dashboard (product grid + search)                       │
│  ├── Editor (product form)                                   │
│  ├── Publish (QR code screen)                                │
│  ├── QrCodes (gallery)                                       │
│  ├── Sustainability (CO₂ analytics)                          │
│  └── Settings (base URL, languages, org)                     │
│                                                              │
│  data.jsx (SonaxData)                                        │
│  ├── loadProducts / saveProducts → localStorage              │
│  ├── productUrl(p) → base64url QR URL                        │
│  ├── slimProduct(p) → strips image before encoding           │
│  └── getBase / setBase → localStorage['sonax_base']          │
└─────────────────────────────────────────────────────────────┘
                         │
              [QR Code URL generated]
              [Printed on product label]
                         │
                    [Customer scans]
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Google App Engine                            │
│              sonax-dpp.appspot.com                           │
│                                                              │
│  index.html → redirect → console.html?dpp=<base64>          │
│                                                              │
│  Boot router (App.jsx):                                      │
│  ?dpp= detected → decode → render <Landing product={…} />   │
└─────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│               CUSTOMER PHONE (browser)                        │
│                                                              │
│  Landing.jsx — 5-tab passport page                           │
│  ├── Overview: CO₂ donut chart, sustainability note,         │
│  │   packaging recyclability                                  │
│  ├── Formula: ingredient breakdown with percentages          │
│  ├── How to use: interactive step checklist                  │
│  ├── Safety: H/P statements, first aid                       │
│  └── Company: SONAX stats, description, certifications       │
│                                                              │
│  Language: EN / DE / JA / ZH / ES (via i18n.jsx)            │
│  Data source: decoded from URL — no server call              │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow

```
Admin enters product data
        │
        ▼
localStorage['sonax_products_v2']       ← single source of truth (admin device)
        │
        ▼
slimProduct(p)                          ← strip image dataURL (too large for QR)
        │                                  kept fields: id, name, sku, volume, category,
        │                                  tagline, co2Total, co2Scopes, recycledContent,
        │                                  recyclable, sustainNote, formulation, packaging,
        │                                  usage, signalWord, h/pStatements, firstAid,
        │                                  companyDesc (truncated to 160 chars), certifications
        ▼
JSON.stringify → TextEncoder().encode() ← unicode-safe byte conversion
        │
        ▼
btoa(bytes) → URL-safe base64           ← + → -, / → _, strip trailing =
        │
        ▼
https://sonax-dpp.appspot.com?dpp=<b64> ← QR code URL (full data embedded)
        │
        ▼
[QR code rendered by qrcodejs, downloaded as PNG]
        │
        ▼
[Customer scans QR on phone]
        │
        ▼
Browser loads URL → App.jsx boot router
        │
        ▼
atob(b64) → Uint8Array → TextDecoder().decode() → JSON.parse()
        │
        ▼
ReactDOM.render(<Landing product={decoded} heroLayout="split" />)
```

---

## Branch Architecture

| Branch | Purpose | Hosting | Entry point |
|--------|---------|---------|-------------|
| `main` | Full admin console + DPP viewer | Google App Engine | `console.html` (via `index.html` redirect) |
| `ui-only` | Standalone DPP passport page, hardcoded data, no admin | Vercel | `index.html` (direct, no redirect) |

---

## Persistence

| Key | Location | Content |
|-----|----------|---------|
| `sonax_products_v2` | localStorage | Array of product objects |
| `sonax_base` | localStorage | Public passport domain URL |
| `sonax_langs` | localStorage | Enabled language codes |
| `sonax_lang` | localStorage | Selected language (per device) |
| `sonax_steps_<id>` | localStorage | Usage step completion (consumer device) |

---

## Key Constraints

1. **No build step** — Babel standalone compiles JSX in-browser via XHR. Must be served over HTTP/HTTPS (not `file://`). Never add a bundler.
2. **Script load order** — strict dependency order in `console.html`. `window.*` pattern used for all cross-file references.
3. **QR URL size** — base64 payload must stay under ~2,300 chars (QR ECC M limit). `slimProduct` enforces this. If hitting limits, reduce ECC to Low in Settings.
4. **Image handling** — product images (dataURL from file upload) are never included in QR URLs. Passport viewer shows placeholder instead.

---

## Future Architecture (Phase 2)

When moving to production, replace localStorage with:
- **Backend API** (Cloud Run or Cloud Functions) for product CRUD
- **Firestore or Cloud SQL** for product storage
- **Firebase Auth** for admin authentication
- **Analytics** (GA4 or custom) for real scan counts
- Keep the `?dpp=` URL encoding OR switch to server-side rendering per product ID
