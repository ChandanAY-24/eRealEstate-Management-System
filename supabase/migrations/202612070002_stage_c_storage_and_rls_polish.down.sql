-- Rollback for 202612070002_stage_c_storage_and_rls_polish
DROP POLICY IF EXISTS storage_org_insert ON storage.objects;
DROP POLICY IF EXISTS storage_org_select ON storage.objects;
DELETE FROM storage.buckets WHERE id IN ('property-media', 'rera-kyc-vault');
