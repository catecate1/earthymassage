ALTER TABLE public.chat_logs
  ADD COLUMN IF NOT EXISTS client_request_id uuid;

CREATE UNIQUE INDEX IF NOT EXISTS chat_logs_client_request_id_unique
  ON public.chat_logs (client_request_id)
  WHERE client_request_id IS NOT NULL;

COMMENT ON COLUMN public.chat_logs.client_request_id IS 'Stable visitor-generated request identifier used to recognize retries of the same chat message.';