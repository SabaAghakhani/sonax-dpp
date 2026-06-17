# Deploy History

**Format:** `## YYYY-MM-DD HH:MM — Branch → Platform`
Include: URL, command used, files deployed, result, notes.
Append new entries at the bottom.

---

## 2026-06-17 20:04 — main → Firebase Hosting

**URL:** https://sonax-dpp.web.app
**Command:** `firebase deploy`
**Files:** 15 files
**Result:** ✅ Success
**Note:** Initial deployment. Later migrated away from Firebase to App Engine.

---

## 2026-06-17 20:25 — main → Firebase Hosting (QR fix)

**URL:** https://sonax-dpp.web.app
**Command:** `firebase deploy --only hosting`
**Change:** Switched qrcodejs CDN from cdnjs → jsdelivr
**Result:** ✅ Success

---

## 2026-06-17 — main → Google App Engine (pending billing)

**Target URL:** https://sonax-dpp.appspot.com
**Command:** `gcloud app deploy` (region: europe-west3 / Frankfurt)
**Result:** ⏳ Blocked — billing account not yet linked to project
**Next step:** Link billing account at console.cloud.google.com/billing, then re-run `gcloud app deploy`
