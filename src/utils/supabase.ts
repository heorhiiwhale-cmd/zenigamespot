import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface RedirectLog {
  source_url: string;
  destination_url: string;
  gclid: string | null;
  all_params: Record<string, string>;
  user_agent: string | null;
  referrer: string | null;
}

export async function logRedirect(data: RedirectLog): Promise<void> {
  try {
    const { error } = await supabase
      .from('redirect_logs')
      .insert([data]);

    if (error) {
      console.error('Error logging redirect:', error);
    }
  } catch (err) {
    console.error('Exception logging redirect:', err);
  }
}
