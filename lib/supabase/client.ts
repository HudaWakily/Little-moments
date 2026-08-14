import { createBrowserClient } from "@supabase/ssr";
import {
  getSupabaseConfig,
  getSupabaseConfigOrThrow,
  isSupabaseConfigured,
  SupabaseNotConfiguredError,
} from "@/lib/supabase/config";
import type { Database, SupabaseClient } from "@/lib/supabase/types";

export { isSupabaseConfigured, SupabaseNotConfiguredError };

/**
 * Creates a Supabase client for use in Client Components.
 * Throws `SupabaseNotConfiguredError` when environment variables are missing.
 */
export function createClient(): SupabaseClient {
  const { url, anonKey } = getSupabaseConfigOrThrow();

  return createBrowserClient<Database>(url, anonKey);
}

/**
 * Creates a Supabase client only when configuration is present.
 * Returns `null` and avoids throwing when Supabase is not configured.
 */
export function createClientIfConfigured(): SupabaseClient | null {
  const result = getSupabaseConfig();

  if (!result.configured) {
    return null;
  }

  return createBrowserClient<Database>(
    result.config.url,
    result.config.anonKey,
  );
}
