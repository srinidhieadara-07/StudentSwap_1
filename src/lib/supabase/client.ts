import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock-campus-rexchange.supabase.co';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-anon-key-rexchange-2026';

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

export const supabase = createClient();
