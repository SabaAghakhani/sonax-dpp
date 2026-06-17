# Change Log

**Format:** `## YYYY-MM-DD — Title`
Include: what changed, why, files affected.
Append new entries at the bottom.

---

## 2026-06-17 — Initial prototype build

**What:** Full admin console + Digital Product Passport viewer built from scratch.

**Key decisions:**
- No-build React 18: Babel standalone compiles JSX in-browser. No npm, no bundler.
- Data travels with QR code: product JSON → base64url → `?dpp=` URL param. No backend needed.
- Boot router in App.jsx detects `?dpp=` on load → renders standalone Landing page or full admin App.
- 5-language i18n (EN/DE/JA/ZH/ES) built into i18n.jsx.
- Seed catalog with 5 SONAX products.

**Files created:** All project files (initial build).

---

## 2026-06-17 — Firebase → App Engine migration

**What:** Removed Firebase Hosting, added Google App Engine static hosting.

**Why:** User wanted to move away from Firebase to pure Google Cloud.

**Changes:**
- Deleted `firebase.json`, `.firebase/` directory
- Created `app.yaml` (App Engine static file config, europe-west3 / Frankfurt)
- Renamed `SONAX Product Console.html` → `console.html` (removed spaces from filename)
- Updated `index.html` redirect target from `SONAX%20Product%20Console.html` to `console.html`

**Files affected:** `app.yaml` (new), `index.html`, `console.html` (renamed)

---

## 2026-06-17 — QR code CDN fix

**What:** QR codes were not rendering (blank white box in the Publish screen).

**Why:** qrcodejs was loaded from cdnjs (`cdnjs.cloudflare.com`) which was silently failing. The `Qr` component checks `if (!window.QRCode) return` and renders nothing when the library is missing.

**Fix:** Switched CDN to jsdelivr (`cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js`).

**Files affected:** `console.html` line 493

---

## 2026-06-17 — Repo init, documentation, ui-only branch

**What:** 
- Initialized git repository
- Added `CLAUDE.md`, `plan.md`, `.gitignore`, `.claude/` folder
- Created `ui-only` branch: standalone DPP passport page for Vercel presentation
- Added `app/product.jsx`: hardcoded Active Foam Car Shampoo data
- Rewrote `index.html` in ui-only to render Landing directly (no admin console)
- Removed all admin-only files from ui-only branch

**Files affected:** All (git init); `CLAUDE.md`, `plan.md`, `.gitignore`, `.claude/**` (new); ui-only branch changes.
