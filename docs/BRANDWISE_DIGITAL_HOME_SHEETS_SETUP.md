# BrandWise Digital Home Snapshot — Enterprise Google Sheets + Apps Script Setup Runbook

This runbook connects **BrandWise Digital Home Snapshot** (`/brandwise/digital-home-snapshot`) to Google Sheets via Google Apps Script using Julisha Solutions' **server-side proxy architecture** (zero browser CORS failures, zero leaked Apps Script secrets in frontend JS, and redundant PostgreSQL/Supabase backup).

---

## Architecture Overview

```text
Browser Form (/brandwise/digital-home-snapshot)
   │
   ├── 1. POST /api/digital-home-audit  (Netlify Function: netlify/functions/digital-home-audit.mjs)
   │        ├── Sink A: Google Apps Script Web App (brandwise_digital_home_sheets.gs) ──▶ Google Sheets
   │        └── Sink B: Supabase table `digital_home_audit_requests`
   │
   ├── 2. Fallback: Supabase Edge Function `digital-home-audit-request`
   │        ├── Sink A: Google Apps Script Web App ──▶ Google Sheets
   │        └── Sink B: Supabase `digital_home_audit_requests`
   │
   └── 3. Fail-safe: Direct Supabase `contact_submissions` anon insert
```

---

## Step 1: Create & Initialize Your Google Sheet (2 Minutes)

1. Create a new Google Sheet named: **`Julisha BrandWise — Digital Home Snapshot Queue`**.
2. Open **Extensions → Apps Script**.
3. Delete any boilerplate `myFunction` code and paste the full contents of:
   `scripts/google-apps-script/brandwise_digital_home_sheets.gs`
4. Click **Save** (`Ctrl+S`), select **`setupBrandWiseSheet`** from the function dropdown at the top, and click **Run** (grant spreadsheet permissions when prompted).
   - Verify two tabs are automatically formatted: **`Audit Requests`** (20 dark-gold headers, frozen header row, status dropdowns) and **`Pipeline Summary`** (live KPI counts).

---

## Step 2: Configure Apps Script Security & Email Properties (1 Minute)

1. Inside Apps Script, open **Project Settings** (gear icon on the left) → scroll to **Script Properties** → **Add script property**:
   - **`BRANDWISE_SHARED_SECRET`**: Generate a strong random string (e.g., `julisha_bwa_prod_...`). Save this value—you will paste the exact same value into Netlify/Supabase env vars.
   - **`NOTIFICATION_EMAIL`** *(optional but recommended)*: `marketing@julishasolutions.com` (receives instant email alerts containing the client brief + Antigravity audit command).

---

## Step 3: Deploy the Apps Script Web App (1 Minute)

1. Click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** → choose **Web app**.
3. Set:
   - **Description**: `BrandWise Digital Home Intake v1.0`
   - **Execute as**: **Me**
   - **Who has access**: **Anyone** *(protected by your `BRANDWISE_SHARED_SECRET` inside `doPost`)*
4. Click **Deploy** and copy the **`Web app URL`** (looks like `https://script.google.com/macros/s/.../exec`).

---

## Step 4: Connect Your Production Secrets (1 Minute)

### Option A — Netlify Hosting (Recommended Primary Proxy)
In **Netlify Dashboard → Site configuration → Environment variables**, add:
- `APPS_SCRIPT_AUDIT_URL` = `https://script.google.com/macros/s/.../exec`
- `BRANDWISE_SHEETS_SECRET` = `<exact BRANDWISE_SHARED_SECRET from Step 2>`
- `SUPABASE_URL` = `https://<your-project-ref>.supabase.co` *(same URL as `VITE_SUPABASE_URL`)*
- `SUPABASE_SERVICE_ROLE_KEY` = `<your Supabase service role key>` *(server-only; enables direct write to `digital_home_audit_requests`)*

Trigger a Netlify redeploy so `/api/digital-home-audit` picks up the new variables.

### Option B — Supabase Migration & Edge Function Secrets
Run the SQL migration in `supabase/migrations/20261202000000_create_digital_home_audit_requests.sql` against your Supabase project, then set the Edge Function secrets:
```bash
supabase secrets set APPS_SCRIPT_AUDIT_URL="https://script.google.com/macros/s/.../exec" BRANDWISE_SHEETS_SECRET="<your_secret>"
supabase functions deploy digital-home-audit-request --no-verify-jwt
```

---

## Step 5: Verify End-to-End Health

1. **Test Apps Script `doGet`**:
   ```bash
   curl -L "https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec"
   ```
   Expected response: `{"ok":true,"service":"BrandWise Digital Home Snapshot Intake","version":"1.0.0",...}`

2. **Submit a test request** on `/brandwise/digital-home-snapshot` using a real public test domain (e.g., `https://julishasolutions.com`).
   - Confirm the Confirmation Receipt displays your `Reference ID` (`BWA-...`) and **"Google Sheets Intake: Synced"**.
   - Confirm a new row appears in your **`Audit Requests`** sheet with `NEW` status and formula-injection-safe cells.
