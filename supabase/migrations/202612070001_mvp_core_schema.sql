-- Stage B Migration: 202612070001_mvp_core_schema
-- Scope: APPROVED FEAT-001..006 (APP-MVP-001)

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS postgis WITH SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions;

-- 2. Organizations & Branches (FEAT-002)
CREATE TABLE IF NOT EXISTS public.organizations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  rera_registration_no TEXT,
  subscription_tier TEXT NOT NULL DEFAULT 'enterprise',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.branches (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. User Profiles & RBAC+ABAC (FEAT-001)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  branch_id TEXT REFERENCES public.branches(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  role_title TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('Platform', 'Organization', 'Operational', 'External')),
  mfa_enabled BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Helper for tenant-scoped RLS
CREATE OR REPLACE FUNCTION public.current_org_id()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    NULLIF(auth.jwt() ->> 'organization_id', ''),
    (SELECT organization_id FROM public.user_profiles WHERE id = auth.uid() LIMIT 1)
  );
$$;

-- 4. Property Inventory & Lifecycle (FEAT-003 & FEAT-004)
CREATE TABLE IF NOT EXISTS public.properties (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  branch_id TEXT REFERENCES public.branches(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Residential', 'Commercial', 'Industrial', 'Land', 'Mixed-use')),
  property_type TEXT NOT NULL,
  purpose TEXT NOT NULL CHECK (purpose IN ('Sale', 'Rent', 'Lease')),
  bhk INTEGER NOT NULL DEFAULT 0,
  carpet_area_sqft INTEGER NOT NULL CHECK (carpet_area_sqft > 0),
  built_up_area_sqft INTEGER NOT NULL CHECK (built_up_area_sqft > 0),
  super_built_up_area_sqft INTEGER NOT NULL CHECK (super_built_up_area_sqft > 0),
  price_inr BIGINT NOT NULL CHECK (price_inr > 0),
  city TEXT NOT NULL,
  locality TEXT NOT NULL,
  address TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  location extensions.geography(Point, 4326),
  rera_id TEXT NOT NULL,
  rera_verified BOOLEAN NOT NULL DEFAULT false,
  ownership_verified BOOLEAN NOT NULL DEFAULT false,
  possession_status TEXT NOT NULL CHECK (possession_status IN ('Ready to Move', 'Under Construction')),
  furnishing TEXT NOT NULL CHECK (furnishing IN ('Unfurnished', 'Semi-Furnished', 'Fully Furnished')),
  amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL CHECK (status IN ('Draft', 'Pending Verification', 'Active', 'Reserved', 'Under Negotiation', 'Sold', 'Rented', 'Leased', 'Expired', 'Archived')),
  owner_name TEXT NOT NULL,
  assigned_agent TEXT NOT NULL,
  media_count INTEGER NOT NULL DEFAULT 0,
  has_360_tour BOOLEAN NOT NULL DEFAULT false,
  has_floor_plan BOOLEAN NOT NULL DEFAULT false,
  embedding extensions.vector(1536),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_properties_org_status ON public.properties (organization_id, status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_properties_city_bhk ON public.properties (city, bhk, price_inr) WHERE status = 'Active' AND deleted_at IS NULL;

CREATE TABLE IF NOT EXISTS public.property_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id TEXT NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status TEXT NOT NULL,
  actor TEXT NOT NULL,
  reason TEXT NOT NULL,
  price_inr BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_prop_history_prop_id ON public.property_status_history (property_id, created_at DESC);

-- 5. CRM Leads & Interaction Timeline (FEAT-005)
CREATE TABLE IF NOT EXISTS public.leads (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  customer_type TEXT NOT NULL CHECK (customer_type IN ('Buyer', 'Seller', 'Tenant', 'Investor')),
  source TEXT NOT NULL CHECK (source IN ('Web', 'WhatsApp', 'Call', 'Referral', 'Campaign')),
  city TEXT NOT NULL,
  budget_inr BIGINT NOT NULL DEFAULT 0,
  requirement_summary TEXT NOT NULL DEFAULT '',
  stage TEXT NOT NULL,
  assigned_agent_id TEXT NOT NULL,
  assigned_agent_name TEXT NOT NULL,
  sla_due_at TIMESTAMPTZ NOT NULL,
  next_follow_up_date DATE NOT NULL,
  score INTEGER NOT NULL DEFAULT 50,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_org_stage ON public.leads (organization_id, stage);

CREATE TABLE IF NOT EXISTS public.lead_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id TEXT NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  from_stage TEXT,
  to_stage TEXT NOT NULL,
  actor TEXT NOT NULL,
  notes TEXT NOT NULL,
  next_follow_up_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. AI Inference Logs (FEAT-006 / NIST AI RMF)
CREATE TABLE IF NOT EXISTS public.ai_inference_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id TEXT NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  model_version TEXT NOT NULL,
  query_text TEXT NOT NULL,
  extracted_params JSONB NOT NULL DEFAULT '{}'::jsonb,
  recommended_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Enable Row-Level Security (RLS) on ALL tables
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_inference_logs ENABLE ROW LEVEL SECURITY;

-- Policies: Organizations & Branches
CREATE POLICY org_select_own ON public.organizations
  FOR SELECT TO authenticated
  USING (id = public.current_org_id());

CREATE POLICY branches_select_own ON public.branches
  FOR SELECT TO authenticated
  USING (organization_id = public.current_org_id());

CREATE POLICY profile_select_own ON public.user_profiles
  FOR SELECT TO authenticated
  USING (id = auth.uid() OR organization_id = public.current_org_id());

-- Policies: Properties (Public Active Discovery + Org-Scoped Management)
CREATE POLICY properties_public_active_select ON public.properties
  FOR SELECT TO anon, authenticated
  USING (status = 'Active' AND deleted_at IS NULL);

CREATE POLICY properties_org_select ON public.properties
  FOR SELECT TO authenticated
  USING (organization_id = public.current_org_id() AND deleted_at IS NULL);

CREATE POLICY properties_org_insert ON public.properties
  FOR INSERT TO authenticated
  WITH CHECK (organization_id = public.current_org_id());

CREATE POLICY properties_org_update ON public.properties
  FOR UPDATE TO authenticated
  USING (organization_id = public.current_org_id())
  WITH CHECK (organization_id = public.current_org_id());

-- Policies: Property Status History
CREATE POLICY prop_history_org_select ON public.property_status_history
  FOR SELECT TO authenticated
  USING (organization_id = public.current_org_id());

CREATE POLICY prop_history_org_insert ON public.property_status_history
  FOR INSERT TO authenticated
  WITH CHECK (organization_id = public.current_org_id());

-- Policies: Leads & Activities
CREATE POLICY leads_org_all ON public.leads
  FOR ALL TO authenticated
  USING (organization_id = public.current_org_id())
  WITH CHECK (organization_id = public.current_org_id());

CREATE POLICY lead_activities_org_all ON public.lead_activities
  FOR ALL TO authenticated
  USING (organization_id = public.current_org_id())
  WITH CHECK (organization_id = public.current_org_id());

-- Policies: AI Inference Logs
CREATE POLICY ai_logs_org_all ON public.ai_inference_logs
  FOR ALL TO authenticated
  USING (organization_id = public.current_org_id())
  WITH CHECK (organization_id = public.current_org_id());

-- 8. Seed Initial Multi-Tenant Demo Organization & Verified Active Inventory
INSERT INTO public.organizations (id, name, rera_registration_no, subscription_tier)
VALUES ('ORG-APEX-01', 'Apex Realty India', 'PRM/KA/RERA/1251/446/AG/190101', 'enterprise')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.branches (id, organization_id, name, city) VALUES
  ('BR-BLR-01', 'ORG-APEX-01', 'Bengaluru · Indiranagar Branch', 'Bengaluru'),
  ('BR-BOM-01', 'ORG-APEX-01', 'Mumbai · Bandra West Branch', 'Mumbai'),
  ('BR-PNQ-01', 'ORG-APEX-01', 'Pune · Koregaon Park Branch', 'Pune'),
  ('BR-GGN-01', 'ORG-APEX-01', 'Gurugram · DLF Phase 5 Branch', 'Gurugram'),
  ('BR-HYD-01', 'ORG-APEX-01', 'Hyderabad · HITEC City Branch', 'Hyderabad')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.properties (
  id, organization_id, branch_id, title, category, property_type, purpose, bhk,
  carpet_area_sqft, built_up_area_sqft, super_built_up_area_sqft, price_inr,
  city, locality, address, lat, lng, location, rera_id, rera_verified, ownership_verified,
  possession_status, furnishing, amenities, status, owner_name, assigned_agent,
  media_count, has_360_tour, has_floor_plan
) VALUES
  (
    'PROP-BLR-101', 'ORG-APEX-01', 'BR-BLR-01',
    'Skyline Residences · 3 BHK Sky Deck', 'Residential', 'Apartment', 'Sale', 3,
    1840, 2150, 2420, 24500000,
    'Bengaluru', 'Indiranagar', '100 Feet Road, Indiranagar, Bengaluru 560038',
    12.9784, 77.6408, extensions.ST_SetSRID(extensions.ST_MakePoint(77.6408, 12.9784), 4326)::extensions.geography,
    'PRM/KA/RERA/1251/446/PR/210318', true, true,
    'Ready to Move', 'Semi-Furnished',
    '["EV Charging", "Clubhouse", "24x7 Security", "Solar Power"]'::jsonb,
    'Active', 'Rajeshwari Kulkarni', 'Priya Nair', 14, true, true
  ),
  (
    'PROP-BOM-204', 'ORG-APEX-01', 'BR-BOM-01',
    'Seaward Terrace · 2 BHK Sea-Facing', 'Residential', 'Apartment', 'Sale', 2,
    1120, 1310, 1490, 38500000,
    'Mumbai', 'Bandra West', 'Pali Hill, Bandra West, Mumbai 400050',
    19.0607, 72.8265, extensions.ST_SetSRID(extensions.ST_MakePoint(72.8265, 19.0607), 4326)::extensions.geography,
    'P51800047219', true, true,
    'Ready to Move', 'Fully Furnished',
    '["Sea View", "Gym", "Concierge", "Valet Parking"]'::jsonb,
    'Active', 'Vikramaditya Rao', 'Priya Nair', 11, true, true
  ),
  (
    'PROP-PNQ-308', 'ORG-APEX-01', 'BR-PNQ-01',
    'Banyan Courtyard · 3 BHK Garden Suite', 'Residential', 'Apartment', 'Sale', 3,
    1690, 1960, 2200, 16800000,
    'Pune', 'Koregaon Park', 'Lane 7, Koregaon Park, Pune 411001',
    18.5362, 73.8940, extensions.ST_SetSRID(extensions.ST_MakePoint(73.8940, 18.5362), 4326)::extensions.geography,
    'P52100039104', true, true,
    'Under Construction', 'Unfurnished',
    '["Landscaped Garden", "Clubhouse", "Rainwater Harvesting"]'::jsonb,
    'Active', 'Rajeshwari Kulkarni', 'Priya Nair', 9, false, true
  ),
  (
    'PROP-GGN-412', 'ORG-APEX-01', 'BR-GGN-01',
    'Aravalli Crest · 4 BHK Penthouse', 'Residential', 'Penthouse', 'Sale', 4,
    2950, 3420, 3890, 52000000,
    'Gurugram', 'Golf Course Road', 'DLF Phase 5, Golf Course Road, Gurugram 122009',
    28.4421, 77.0998, extensions.ST_SetSRID(extensions.ST_MakePoint(77.0998, 28.4421), 4326)::extensions.geography,
    'RC/REP/HARERA/GGM/612/344/2025', true, true,
    'Ready to Move', 'Semi-Furnished',
    '["Private Terrace", "Infinity Pool", "Concierge", "EV Charging"]'::jsonb,
    'Active', 'Arjun Malhotra', 'Priya Nair', 16, true, true
  ),
  (
    'PROP-HYD-505', 'ORG-APEX-01', 'BR-HYD-01',
    'CyberHub Commerce Tower · Grade-A Floor', 'Commercial', 'Office Space', 'Lease', 0,
    4200, 4850, 5400, 480000,
    'Hyderabad', 'HITEC City', 'Mindspace Madhapur, HITEC City, Hyderabad 500081',
    17.4435, 78.3772, extensions.ST_SetSRID(extensions.ST_MakePoint(78.3772, 17.4435), 4326)::extensions.geography,
    'P02400005112', false, true,
    'Ready to Move', 'Fully Furnished',
    '["100% Power Backup", "24x7 Security", "Metro Access", "Cafeteria"]'::jsonb,
    'Active', 'Deccan Realty Trust', 'Priya Nair', 7, false, true
  ),
  (
    'PROP-BLR-109', 'ORG-APEX-01', 'BR-BLR-01',
    'Whitefield Tech Park · 2 BHK Smart Home', 'Residential', 'Apartment', 'Rent', 2,
    1080, 1260, 1410, 62000,
    'Bengaluru', 'Whitefield', 'ITPL Main Road, Whitefield, Bengaluru 560066',
    12.9855, 77.7369, extensions.ST_SetSRID(extensions.ST_MakePoint(77.7369, 12.9855), 4326)::extensions.geography,
    'PRM/KA/RERA/1251/446/PR/200814', true, true,
    'Ready to Move', 'Fully Furnished',
    '["Co-working Lounge", "Gym", "EV Charging"]'::jsonb,
    'Pending Verification', 'Rajeshwari Kulkarni', 'Priya Nair', 6, false, true
  ),
  (
    'PROP-PNQ-315', 'ORG-APEX-01', 'BR-PNQ-01',
    'Baner Ridge · 3 BHK Corner Unit', 'Residential', 'Apartment', 'Sale', 3,
    1520, 1790, 1980, 14200000,
    'Pune', 'Baner', 'Pancard Club Road, Baner, Pune 411045',
    18.5590, 73.7868, extensions.ST_SetSRID(extensions.ST_MakePoint(73.7868, 18.5590), 4326)::extensions.geography,
    'P52100041990', true, true,
    'Ready to Move', 'Semi-Furnished',
    '["Clubhouse", "Kids Play Area", "Solar Power"]'::jsonb,
    'Under Negotiation', 'Suresh Deshpande', 'Priya Nair', 10, true, true
  )
ON CONFLICT (id) DO NOTHING;
