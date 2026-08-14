export {
  getSupabaseConfig,
  getSupabaseConfigOrThrow,
  isSupabaseConfigured,
  SupabaseNotConfiguredError,
  SUPABASE_ENV_KEYS,
  SUPABASE_MESSAGES,
} from "@/lib/supabase/config";

export { createClient, createClientIfConfigured } from "@/lib/supabase/client";
export {
  createClient as createServerClient,
  createClientIfConfigured as createServerClientIfConfigured,
} from "@/lib/supabase/server";

export { testSupabaseConnection } from "@/lib/supabase/test-connection";

export { STORAGE_BUCKETS } from "@/lib/supabase/types";

export type {
  Album,
  AlbumInsert,
  AlbumPhoto,
  AlbumPhotoInsert,
  AlbumPhotoUpdate,
  AlbumStatus,
  AlbumUpdate,
  AlbumWithPhotos,
  Database,
  Json,
  SupabaseClient,
  SupabaseConfig,
  SupabaseConfigResult,
  SupabaseConnectionResult,
  Theme,
  ThemeInsert,
  ThemeUpdate,
} from "@/lib/supabase/types";
