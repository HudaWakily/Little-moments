import type { SupabaseConfig, SupabaseConfigResult } from "@/lib/supabase/types";

export const SUPABASE_ENV_KEYS = {
  url: "NEXT_PUBLIC_SUPABASE_URL",
  anonKey: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
} as const;

const PLACEHOLDER_URL = "https://your-project.supabase.co";
const PLACEHOLDER_ANON_KEY = "your-anon-key";

export const SUPABASE_MESSAGES = {
  missingUrl: `Supabase não está configurado. Defina ${SUPABASE_ENV_KEYS.url} no arquivo .env.local.`,
  missingAnonKey: `Supabase não está configurado. Defina ${SUPABASE_ENV_KEYS.anonKey} no arquivo .env.local.`,
  placeholderValues:
    "Supabase ainda usa valores de exemplo. Atualize .env.local com as credenciais do seu projeto.",
  connectionFailed:
    "Não foi possível conectar ao Supabase. Verifique a URL e a chave anônima.",
  connectionSuccess: "Conexão com Supabase estabelecida com sucesso.",
} as const;

function isPresent(value: string | undefined): value is string {
  return Boolean(value && value.trim() !== "");
}

function isPlaceholder(value: string, placeholder: string): boolean {
  return value.trim() === placeholder;
}

export function getSupabaseConfig(): SupabaseConfigResult {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!isPresent(url)) {
    return { configured: false, error: SUPABASE_MESSAGES.missingUrl };
  }

  if (!isPresent(anonKey)) {
    return { configured: false, error: SUPABASE_MESSAGES.missingAnonKey };
  }

  if (isPlaceholder(url, PLACEHOLDER_URL) || isPlaceholder(anonKey, PLACEHOLDER_ANON_KEY)) {
    return { configured: false, error: SUPABASE_MESSAGES.placeholderValues };
  }

  const config: SupabaseConfig = { url, anonKey };

  return { configured: true, config };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig().configured;
}

export class SupabaseNotConfiguredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseNotConfiguredError";
  }
}

export function getSupabaseConfigOrThrow(): SupabaseConfig {
  const result = getSupabaseConfig();

  if (!result.configured) {
    throw new SupabaseNotConfiguredError(result.error);
  }

  return result.config;
}
