import { supabase } from './client';

export async function attachSupabaseAuth({ next }: { next: (request: Request) => Promise<Response> }) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return next(new Request(window.location.href));
  const headers = new Headers();
  headers.set('Authorization', `Bearer ${token}`);
  return next(new Request(window.location.href, { headers }));
}
