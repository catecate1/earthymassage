DROP POLICY IF EXISTS "Anyone can read owner status" ON public.owner_status;
CREATE POLICY "Owners can read owner status"
ON public.owner_status FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'owner'::public.app_role));
REVOKE SELECT ON public.owner_status FROM anon;
GRANT SELECT, UPDATE ON public.owner_status TO authenticated;
GRANT ALL ON public.owner_status TO service_role;