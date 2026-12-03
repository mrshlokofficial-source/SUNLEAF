-- ==============================================================================
-- Promote First Registered User to Owner
-- Run this in Supabase SQL Editor after signing up with your admin email.
-- ==============================================================================

UPDATE public.profiles
SET role = 'owner'
WHERE email = 'Sunleafspices.2026@gmail.com';

-- Or promote the earliest created user regardless of email:
-- UPDATE public.profiles
-- SET role = 'owner'
-- WHERE id = (SELECT id FROM public.profiles ORDER BY created_at ASC LIMIT 1);
