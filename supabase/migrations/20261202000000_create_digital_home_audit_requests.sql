-- BrandWise Digital Home Snapshot intake table
-- Durable Postgres backing store alongside Google Sheets (Apps Script) intake ledger.

CREATE TABLE IF NOT EXISTS public.digital_home_audit_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT UNIQUE NOT NULL,
  website_url TEXT NOT NULL,
  domain_normalized TEXT NOT NULL,
  industry_archetype TEXT NOT NULL,
  audit_tier TEXT NOT NULL DEFAULT 'tier_0_snapshot',
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  phone TEXT,
  jurisdictions TEXT[] NOT NULL DEFAULT ARRAY['KE'],
  primary_goal TEXT,
  competitor_url TEXT,
  dpa_consent BOOLEAN NOT NULL DEFAULT false,
  source_path TEXT DEFAULT '/brandwise/digital-home-snapshot',
  status TEXT NOT NULL DEFAULT 'NEW',
  sheets_sync_status TEXT NOT NULL DEFAULT 'PENDING',
  sheets_row_number INTEGER,
  duplicate_within_30d BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_dhar_domain_created_at
  ON public.digital_home_audit_requests (domain_normalized, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_dhar_email
  ON public.digital_home_audit_requests (email);

CREATE INDEX IF NOT EXISTS idx_dhar_status_created_at
  ON public.digital_home_audit_requests (status, created_at DESC);

ALTER TABLE public.digital_home_audit_requests ENABLE ROW LEVEL SECURITY;

-- Public visitors can submit verified requests when DPA consent is granted,
-- without exposing any SELECT permissions to anonymous roles.
DROP POLICY IF EXISTS "Public can submit BrandWise audit requests" ON public.digital_home_audit_requests;
CREATE POLICY "Public can submit BrandWise audit requests"
  ON public.digital_home_audit_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (dpa_consent = true);

-- Only authenticated Julisha staff/admins can read or manage requests.
DROP POLICY IF EXISTS "Authenticated users can view BrandWise audit requests" ON public.digital_home_audit_requests;
CREATE POLICY "Authenticated users can view BrandWise audit requests"
  ON public.digital_home_audit_requests
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated users can update BrandWise audit requests" ON public.digital_home_audit_requests;
CREATE POLICY "Authenticated users can update BrandWise audit requests"
  ON public.digital_home_audit_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated users can delete BrandWise audit requests" ON public.digital_home_audit_requests;
CREATE POLICY "Authenticated users can delete BrandWise audit requests"
  ON public.digital_home_audit_requests
  FOR DELETE
  TO authenticated
  USING (true);
