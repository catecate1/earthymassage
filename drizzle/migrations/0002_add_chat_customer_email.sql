ALTER TABLE public.chat_logs
  ADD COLUMN IF NOT EXISTS customer_email text;

COMMENT ON COLUMN public.chat_logs.customer_email IS 'Customer-provided reply address for this chat message; visible only to owners.';