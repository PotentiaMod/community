import { createClient } from '@supabase/supabase-js';
import { getRequestHeader } from '@tanstack/react-start/server';
import type { Database } from '@/integrations/supabase/types';
export async function reader() {
  const header = getRequestHeader('authorization');
  if (!header) {
    const { supabasePublic } = await import('@/integrations/supabase/client.server');
    return supabasePublic;
  }
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Community is unavailable.');
  const client = createClient<Database>(url, key, { global: { headers: { Authorization: header } }, auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await client.auth.getUser(header.replace(/^Bearer /, ''));
  if (error || !data.user) throw new Error('Please sign in again.');
  return client;
}
