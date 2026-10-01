CREATE OR REPLACE FUNCTION public.claim_reward(p_claim_type text, p_claim_key text, p_points integer, p_metadata jsonb DEFAULT '{}'::jsonb)
RETURNS public.reward_claims
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_claim public.reward_claims;
BEGIN
  IF v_user_id IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF p_points < 0 THEN RAISE EXCEPTION 'Invalid reward'; END IF;
  INSERT INTO public.reward_claims(user_id, claim_type, claim_key, points, metadata)
  VALUES(v_user_id, p_claim_type, p_claim_key, p_points, p_metadata)
  RETURNING * INTO v_claim;
  UPDATE public.wallets SET points = points + p_points WHERE user_id = v_user_id;
  RETURN v_claim;
EXCEPTION WHEN unique_violation THEN
  RAISE EXCEPTION 'Reward already claimed';
END;
$$;
REVOKE EXECUTE ON FUNCTION public.claim_reward(text, text, integer, jsonb) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.claim_reward(text, text, integer, jsonb) FROM anon;
GRANT EXECUTE ON FUNCTION public.claim_reward(text, text, integer, jsonb) TO authenticated;