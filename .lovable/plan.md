# PopePay production-ready foundation

## User-facing outcome
- Replace circular letter badges, bubbly controls, and liquid-glass styling with a restrained futuristic banking interface.
- Add real Supabase sign-up/sign-in and persist the user wallet, transactions, rewards, beneficiaries, PIN metadata, biometric credential metadata, and support requests.
- Make biometric enrollment and unlock use the device WebAuthn API when available, with a secure PIN fallback.
- Keep the current five-tab mobile shell, but make transfers, airtime/data, electricity, betting, cable, QR payments, rewards, and receipts sync to Supabase after authentication.
- Add a Help & Support center with FAQs, support tickets, and transaction dispute capture.
- Add provider integration boundaries that remain sandbox-safe until the user supplies production credentials.

## Implementation sequence
1. Create Supabase schema, grants, RLS policies, wallet/reward transaction RPC, and support/dispute tables.
2. Add public authentication screen and session handling without exposing protected data to signed-out users.
3. Add authenticated server functions for profile bootstrap, wallet state, transaction writes, rewards claims, and support tickets.
4. Replace local-only state with Supabase-first state plus a safe signed-out demo preview; keep browser preferences local.
5. Add WebAuthn registration/assertion helpers, PIN setup/change/verification, and clear unsupported-device fallback states.
6. Add official-style vector brand marks for supported Nigerian banks, telcos, DisCos, and bill providers without hotlinked image dependencies.
7. Refresh the visual system: precision navigation dock, denser quick actions, semantic tokens, reduced rounded surfaces, and polished motion.
8. Add provider-ready adapters and environment checks for Paystack/Flutterwave/Monnify, VTpass/ClubKonnect, KYC, SMS/OTP, and BaaS; do not claim live money movement until credentials and regulated provider onboarding exist.
9. Add support flows, metadata, tests, and responsive end-to-end verification.
10. Apply the required routine package security update and re-check the build.

## Technical notes
- User-owned tables use authenticated RLS keyed by `auth.uid()`; roles remain separate from profiles.
- PIN secrets are never stored in plaintext; server-side verification uses a salted hash and rate-limit fields.
- WebAuthn credential public keys and counters are stored, but private biometric material stays on the device.
- Server functions use `requireSupabaseAuth`; privileged clients are loaded only inside protected handlers.
- No real payment provider calls occur without the user opting into an integration and supplying its credentials securely.
