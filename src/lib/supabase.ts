// ============================================================
// Listicle Admin Tool — Supabase Client
// ============================================================

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Safe fallback credentials to prevent next/route compiling from crashing during module import
const safeUrl = supabaseUrl || "https://placeholder-missing-supabase-url.supabase.co";
const safeKey = supabaseAnonKey || "placeholder-missing-supabase-anon-key";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "⚠️ Warning: Supabase environment variables NEXT_PUBLIC_SUPABASE_URL and/or NEXT_PUBLIC_SUPABASE_ANON_KEY are missing. " +
    "Initializing with fallback placeholders to prevent import-time crashes."
  );
}

/**
 * Singleton Supabase client.
 * Safely initialized to prevent top-level module load exceptions.
 */
export const supabase = createClient(safeUrl, safeKey);

// Administrative client (Service Role) for bypass RLS on server-side operations
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const supabaseAdmin = supabaseServiceKey
  ? createClient(safeUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : supabase;

