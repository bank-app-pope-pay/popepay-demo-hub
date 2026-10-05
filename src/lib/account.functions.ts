import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Json } from '@/integrations/supabase/types';

const paymentSchema = z.object({
  reference: z.string().min(8).max(80),
  transactionType: z.string().min(1).max(40),
  title: z.string().min(1).max(120),
  subtitle: z.string().min(1).max(180),
  amount: z.number().finite(),
  provider: z.string().max(80).nullable().optional(),
  accountNumber: z.string().max(80).nullable().optional(),
  category: z.string().max(80).nullable().optional(),
  token: z.string().max(120).nullable().optional(),
  sessionId: z.string().max(80).nullable().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const ensureAccount = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { fullName?: string; phone?: string }) => input)
  .handler(async ({ data, context }) => {
    const fullName = data.fullName?.trim() || 'PopePay customer';
    const { error: profileError } = await context.supabase
      .from('profiles')
      .upsert({ user_id: context.userId, full_name: fullName, phone: data.phone ?? null }, { onConflict: 'user_id' });
    if (profileError) throw profileError;
    const { error: walletError } = await context.supabase
      .from('wallets')
      .upsert({ user_id: context.userId, provider_name: 'PopePay MFB' }, { onConflict: 'user_id' });
    if (walletError) throw walletError;
    return { ok: true };
  });

export const getAccountSnapshot = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [profileResult, walletResult, transactionsResult, beneficiariesResult, pinResult] = await Promise.all([
      context.supabase.from('profiles').select('full_name, phone, tier').eq('user_id', context.userId).maybeSingle(),
      context.supabase.from('wallets').select('balance, savings, usd, points, nuban, provider_name').eq('user_id', context.userId).maybeSingle(),
      context.supabase.from('transactions').select('*').eq('user_id', context.userId).order('created_at', { ascending: false }).limit(100),
      context.supabase.from('beneficiaries').select('name, bank, account_number').eq('user_id', context.userId).order('created_at', { ascending: false }).limit(8),
      context.supabase.from('user_pins').select('id').eq('user_id', context.userId).maybeSingle(),
    ]);
    const error = profileResult.error || walletResult.error || transactionsResult.error || beneficiariesResult.error || pinResult.error;
    if (error) throw error;
    return {
      profile: profileResult.data,
      wallet: walletResult.data,
      transactions: transactionsResult.data ?? [],
      beneficiaries: beneficiariesResult.data ?? [],
      pinConfigured: Boolean(pinResult.data),
    };
  });

export const applyPayment = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: z.input<typeof paymentSchema>) => paymentSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: transaction, error } = await context.supabase.rpc('apply_wallet_transaction', {
      p_reference: data.reference,
      p_transaction_type: data.transactionType,
      p_title: data.title,
      p_subtitle: data.subtitle,
      p_amount: data.amount,
      ...(data.provider ? { p_provider: data.provider } : {}),
      ...(data.accountNumber ? { p_account_number: data.accountNumber } : {}),
      ...(data.category ? { p_category: data.category } : {}),
      ...(data.token ? { p_token: data.token } : {}),
      ...(data.sessionId ? { p_session_id: data.sessionId } : {}),
      p_metadata: (data.metadata ?? {}) as Json,
    });
    if (error) throw error;
    const { data: wallet, error: walletError } = await context.supabase
      .from('wallets').select('balance, savings, usd, points').eq('user_id', context.userId).single();
    if (walletError) throw walletError;
    return { transaction, wallet };
  });

export const claimReward = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { claimType: string; claimKey: string; points: number; metadata?: Record<string, unknown> }) => input)
  .handler(async ({ data, context }) => {
    const { data: claim, error } = await context.supabase.rpc('claim_reward', {
      p_claim_type: data.claimType,
      p_claim_key: data.claimKey,
      p_points: data.points,
      p_metadata: (data.metadata ?? {}) as Json,
    });
    if (error) throw error;
    const { data: wallet, error: walletError } = await context.supabase
      .from('wallets').select('points').eq('user_id', context.userId).single();
    if (walletError) throw walletError;
    return { claim, points: wallet.points };
  });

export const savePin = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { pin: string }) => input)
  .handler(async ({ data, context }) => {
    if (!/^\d{4}$/.test(data.pin)) throw new Error('PIN must contain four digits');
    const salt = crypto.randomUUID();
    const encoded = new TextEncoder().encode(`${salt}:${data.pin}`);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
    const { error } = await context.supabase.from('user_pins').upsert({ user_id: context.userId, pin_hash: hash, pin_salt: salt, failed_attempts: 0, locked_until: null }, { onConflict: 'user_id' });
    if (error) throw error;
    return { ok: true };
  });

export const verifyPin = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { pin: string }) => input)
  .handler(async ({ data, context }) => {
    const { data: row, error } = await context.supabase.from('user_pins').select('pin_hash, pin_salt, failed_attempts, locked_until').eq('user_id', context.userId).maybeSingle();
    if (error) throw error;
    if (!row) return { valid: false, configured: false };
    if (row.locked_until && new Date(row.locked_until).getTime() > Date.now()) return { valid: false, configured: true, locked: true };
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${row.pin_salt}:${data.pin}`));
    const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
    if (hash === row.pin_hash) {
      await context.supabase.from('user_pins').update({ failed_attempts: 0, locked_until: null }).eq('user_id', context.userId);
      return { valid: true, configured: true };
    }
    const failedAttempts = row.failed_attempts + 1;
    await context.supabase.from('user_pins').update({ failed_attempts: failedAttempts, locked_until: failedAttempts >= 5 ? new Date(Date.now() + 15 * 60_000).toISOString() : null }).eq('user_id', context.userId);
    return { valid: false, configured: true, locked: failedAttempts >= 5 };
  });

export const createSupportTicket = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { subject: string; message: string; priority?: string }) => input)
  .handler(async ({ data, context }) => {
    const { data: ticket, error } = await context.supabase.from('support_tickets').insert({ user_id: context.userId, subject: data.subject.trim(), message: data.message.trim(), priority: data.priority ?? 'normal' }).select('id, subject, status, created_at').single();
    if (error) throw error;
    return ticket;
  });

export const saveWebAuthnCredential = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { credentialId: string; publicKey: string; deviceName?: string }) => input)
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from('webauthn_credentials').upsert({
      user_id: context.userId,
      credential_id: data.credentialId,
      public_key: data.publicKey,
      device_name: data.deviceName ?? 'This device',
    }, { onConflict: 'credential_id' });
    if (error) throw error;
    return { ok: true };
  });
