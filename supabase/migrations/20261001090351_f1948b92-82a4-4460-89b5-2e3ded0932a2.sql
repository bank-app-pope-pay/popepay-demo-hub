REVOKE EXECUTE ON FUNCTION public.apply_wallet_transaction(text, text, text, text, numeric, text, text, text, text, text, jsonb) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.apply_wallet_transaction(text, text, text, text, numeric, text, text, text, text, text, jsonb) FROM anon;
ALTER FUNCTION public.apply_wallet_transaction(text, text, text, text, numeric, text, text, text, text, text, jsonb) SECURITY INVOKER;
GRANT EXECUTE ON FUNCTION public.apply_wallet_transaction(text, text, text, text, numeric, text, text, text, text, text, jsonb) TO authenticated;