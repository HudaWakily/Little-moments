import { failDbResult, okDbResult, toDbResult, type DbResult } from "@/lib/database/errors";
import type { SupabaseClient, Theme, ThemeInsert, ThemeUpdate } from "@/lib/supabase/types";

export async function getThemes(
  client: SupabaseClient,
): Promise<DbResult<Theme[]>> {
  const { data, error } = await client
    .from("themes")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(data ?? []);
}

export async function getThemeById(
  client: SupabaseClient,
  id: string,
): Promise<DbResult<Theme>> {
  const { data, error } = await client
    .from("themes")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  return toDbResult(data, error);
}

export async function createTheme(
  client: SupabaseClient,
  theme: ThemeInsert,
): Promise<DbResult<Theme>> {
  const { data, error } = await client
    .from("themes")
    .insert(theme)
    .select("*")
    .single();

  return toDbResult(data, error);
}

export async function updateTheme(
  client: SupabaseClient,
  id: string,
  updates: ThemeUpdate,
): Promise<DbResult<Theme>> {
  const { data, error } = await client
    .from("themes")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  return toDbResult(data, error);
}

export async function deleteTheme(
  client: SupabaseClient,
  id: string,
): Promise<DbResult<null>> {
  const { error } = await client.from("themes").delete().eq("id", id);

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(null);
}
