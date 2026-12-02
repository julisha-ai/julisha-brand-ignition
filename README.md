# Julisha Solutions — Enterprise Web & BrandWise Platform

Official web platform for **Julisha Solutions** ([julishasolutions.com](https://julishasolutions.com/)) and the **BrandWise™** diagnostic and scoping suite.

- **Production Domain**: `https://julishasolutions.com/`
- **AI Governance Ladder**: `https://governance.julishasolutions.com/`
- **Official Contacts**: General `info@julishasolutions.com` | Partnerships `marketing@julishasolutions.com` | Privacy & Legal `julishasolutions@gmail.com`

---

## Architecture & Tech Stack

- **Frontend**: Vite 5.4, React 18, TypeScript 5.5, Tailwind CSS 3.4, shadcn/ui (Radix UI), React Router v7
- **Backend & Persistence**: Supabase (`supabase/functions/`, `supabase/migrations/`), Netlify Functions (`netlify/functions/`)
- **Google Workspace Integration**: Hardened Google Apps Script intake receiver (`scripts/google-apps-script/brandwise_digital_home_sheets.gs`)

---

## Key Application Routes

| Route | Module | Purpose |
| :--- | :--- | :--- |
| `/` | Homepage | Executive AI transformation overview, hero video, generalized enterprise portal highlights |
| `/portfolio` | Portfolio & Case Studies | 16 categorized live production deployments across 6 industries & 9 flagship architectures |
| `/pricing` | Hybrid Pricing | Transparent 3-Track USD & KES investment tiers |
| `/service-recommendations` | **BrandWise Scope Estimator** | 60-second USD/KES investment calculator & 90-day AI implementation roadmap |
| `/brandwise/digital-home-snapshot` | **BrandWise Digital Home Snapshot** | 7-Pillar / 22-check website UX, CRO, CWV & 2026 AI Search (GEO) audit request portal (alias: `/digital-home-audit`) |

---

## Local Development & Verification

```sh
# Install dependencies
npm install

# Start Vite dev server (http://localhost:8080)
npm run dev

# Type-check & production build
npx tsc --noEmit
npm run build

# Syntax check Netlify proxy function
node --check netlify/functions/digital-home-audit.mjs
```

---

## Environment Setup

1. Copy `.env.example` to `.env` for local Vite development (`.env` is gitignored).
2. To connect **BrandWise Digital Home Snapshot** requests to Google Sheets and Supabase:
   - Follow [`docs/BRANDWISE_DIGITAL_HOME_SHEETS_SETUP.md`](./docs/BRANDWISE_DIGITAL_HOME_SHEETS_SETUP.md).
   - Deploy `scripts/google-apps-script/brandwise_digital_home_sheets.gs` as an Apps Script Web App.
   - Set `APPS_SCRIPT_AUDIT_URL`, `BRANDWISE_SHEETS_SECRET`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` in Netlify Environment Variables (and Supabase Edge Function secrets).
   - Apply `supabase/migrations/20261202000000_create_digital_home_audit_requests.sql` to your Supabase database.
