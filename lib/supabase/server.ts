import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import {
  getSupabaseConfig,
  getSupabaseConfigOrThrow,
  isSupabaseConfigured,
  SupabaseNotConfiguredError,
} from "@/lib/supabase/config";
import type { Database, SupabaseClient } from "@/lib/supabase/types";

export { isSupabaseConfigured, SupabaseNotConfiguredError };

/**
 * Creates a Supabase client for use in Server Components, Server Actions, and Route Handlers.
 * Throws `SupabaseNotConfiguredError` when environment variables are missing.
 */
export async function createClient(): Promise<SupabaseClient> {
  const { url, anonKey } = getSupabaseConfigOrThrow();
  const cookieStore = await cookies();

  return createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // setAll is called from a Server Component where cookies cannot be set.
        }
      },
    },
  });
}

/**
 * Creates a Supabase client only when configuration is present.
 * Returns `null` and avoids throwing when Supabase is not configured.
 */
export async function createClientIfConfigured(): Promise<SupabaseClient | null> {
  const result = getSupabaseConfig();

  if (!result.configured) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(result.config.url, result.config.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // setAll is called from a Server Component where cookies cannot be set.
        }
      },
    },
  });
}
