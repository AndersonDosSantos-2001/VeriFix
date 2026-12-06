import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

const hasValidUrl =
  Boolean(supabaseUrl) &&
  supabaseUrl.startsWith('http') &&
  !supabaseUrl.includes('seu-projeto.supabase.co');

const hasValidKey =
  Boolean(supabaseAnonKey) &&
  !supabaseAnonKey.includes('sua-chave-anon-publica-aqui');

export const isSupabaseConfigured = hasValidUrl && hasValidKey;

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
