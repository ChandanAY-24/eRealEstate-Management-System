-- Deterministic Rollback for 202612070001_mvp_core_schema
DROP TABLE IF EXISTS public.ai_inference_logs CASCADE;
DROP TABLE IF EXISTS public.lead_activities CASCADE;
DROP TABLE IF EXISTS public.leads CASCADE;
DROP TABLE IF EXISTS public.property_status_history CASCADE;
DROP TABLE IF EXISTS public.properties CASCADE;
DROP FUNCTION IF EXISTS public.current_org_id();
DROP TABLE IF EXISTS public.user_profiles CASCADE;
DROP TABLE IF EXISTS public.branches CASCADE;
DROP TABLE IF EXISTS public.organizations CASCADE;
