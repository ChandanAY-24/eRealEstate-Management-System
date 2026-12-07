-- Stage C Migration: 202612070002_stage_c_storage_and_rls_polish
-- Scope: Private Storage Buckets + RLS Performance/Security Polish

-- 1. Private Storage Buckets (Property Media & RERA/KYC Vault)
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('property-media', 'property-media', false),
  ('rera-kyc-vault', 'rera-kyc-vault', false)
ON CONFLICT (id) DO NOTHING;

-- Org-scoped Storage RLS policies (path prefix: <organization_id>/...)
CREATE POLICY storage_org_select ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id IN ('property-media', 'rera-kyc-vault')
    AND (storage.foldername(name))[1] = public.current_org_id()
  );

CREATE POLICY storage_org_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id IN ('property-media', 'rera-kyc-vault')
    AND (storage.foldername(name))[1] = public.current_org_id()
  );

-- 2. RLS Polish: Fix auth_rls_initplan & multiple_permissive_policies
DROP POLICY IF EXISTS profile_select_own ON public.user_profiles;
CREATE POLICY profile_select_own ON public.user_profiles
  FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()) OR organization_id = public.current_org_id());

DROP POLICY IF EXISTS properties_public_active_select ON public.properties;
CREATE POLICY properties_public_active_select ON public.properties
  FOR SELECT TO anon
  USING (status = 'Active' AND deleted_at IS NULL);

DROP POLICY IF EXISTS properties_org_select ON public.properties;
CREATE POLICY properties_org_select ON public.properties
  FOR SELECT TO authenticated
  USING (
    (status = 'Active' AND deleted_at IS NULL)
    OR (organization_id = public.current_org_id() AND deleted_at IS NULL)
  );
