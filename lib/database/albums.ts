import { failDbResult, okDbResult, toDbResult, type DbResult } from "@/lib/database/errors";
import type {
  Album,
  AlbumInsert,
  AlbumUpdate,
  AlbumWithPhotos,
  SupabaseClient,
} from "@/lib/supabase/types";

const ALBUM_SELECT = "*";
const ALBUM_WITH_PHOTOS_SELECT = "*, album_photos(*)";

export async function listAlbums(
  client: SupabaseClient,
): Promise<DbResult<Album[]>> {
  const { data, error } = await client
    .from("albums")
    .select(ALBUM_SELECT)
    .order("created_at", { ascending: false });

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(data ?? []);
}

export async function getAlbumById(
  client: SupabaseClient,
  id: string,
): Promise<DbResult<Album>> {
  const { data, error } = await client
    .from("albums")
    .select(ALBUM_SELECT)
    .eq("id", id)
    .maybeSingle();

  return toDbResult(data, error);
}

export async function getAlbumWithPhotos(
  client: SupabaseClient,
  id: string,
): Promise<DbResult<AlbumWithPhotos>> {
  const { data, error } = await client
    .from("albums")
    .select(ALBUM_WITH_PHOTOS_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return failDbResult(error);
  }

  if (!data) {
    return toDbResult<AlbumWithPhotos>(null, null);
  }

  const album = data as Album & { album_photos: AlbumWithPhotos["album_photos"] | null };

  return okDbResult({
    ...album,
    album_photos: (album.album_photos ?? []).sort(
      (a, b) => a.display_order - b.display_order,
    ),
  });
}

export async function createAlbum(
  client: SupabaseClient,
  album: AlbumInsert,
): Promise<DbResult<Album>> {
  const { data, error } = await client
    .from("albums")
    .insert(album)
    .select(ALBUM_SELECT)
    .single();

  return toDbResult(data, error);
}

export async function updateAlbum(
  client: SupabaseClient,
  id: string,
  updates: AlbumUpdate,
): Promise<DbResult<Album>> {
  const { data, error } = await client
    .from("albums")
    .update(updates)
    .eq("id", id)
    .select(ALBUM_SELECT)
    .single();

  return toDbResult(data, error);
}

export async function deleteAlbum(
  client: SupabaseClient,
  id: string,
): Promise<DbResult<null>> {
  const { error } = await client.from("albums").delete().eq("id", id);

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(null);
}

export async function listAlbumsByTheme(
  client: SupabaseClient,
  themeId: string,
): Promise<DbResult<Album[]>> {
  const { data, error } = await client
    .from("albums")
    .select(ALBUM_SELECT)
    .eq("theme_id", themeId)
    .order("created_at", { ascending: false });

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(data ?? []);
}
