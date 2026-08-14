import { getSupabaseConfig, SUPABASE_MESSAGES } from "@/lib/supabase/config";
import type { SupabaseConnectionResult } from "@/lib/supabase/types";

/**
 * Verifies that Supabase is reachable using the configured project credentials.
 * Does not require database tables, storage buckets, or authentication.
 */
export async function testSupabaseConnection(): Promise<SupabaseConnectionResult> {
  const configResult = getSupabaseConfig();

  if (!configResult.configured) {
    return {
      success: false,
      message: configResult.error,
    };
  }

  const { url, anonKey } = configResult.config;

  try {
    const response = await fetch(`${url}/auth/v1/health`, {
      method: "GET",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        success: false,
        message: SUPABASE_MESSAGES.connectionFailed,
      };
    }

    return {
      success: true,
      message: SUPABASE_MESSAGES.connectionSuccess,
    };
  } catch {
    return {
      success: false,
      message: SUPABASE_MESSAGES.connectionFailed,
    };
  }
}
