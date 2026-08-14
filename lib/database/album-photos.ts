import { failDbResult, okDbResult, toDbResult, type DbResult } from "@/lib/database/errors";
import type {
  AlbumPhoto,
  AlbumPhotoInsert,
  AlbumPhotoUpdate,
  SupabaseClient,
} from "@/lib/supabase/types";

const PHOTO_SELECT = "*";

export async function getAlbumPhotos(
  client: SupabaseClient,
  albumId: string,
): Promise<DbResult<AlbumPhoto[]>> {
  const { data, error } = await client
    .from("album_photos")
    .select(PHOTO_SELECT)
    .eq("album_id", albumId)
    .order("display_order", { ascending: true });

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(data ?? []);
}

export async function getAlbumPhotoById(
  client: SupabaseClient,
  id: string,
): Promise<DbResult<AlbumPhoto>> {
  const { data, error } = await client
    .from("album_photos")
    .select(PHOTO_SELECT)
    .eq("id", id)
    .maybeSingle();

  return toDbResult(data, error);
}

export async function createAlbumPhoto(
  client: SupabaseClient,
  photo: AlbumPhotoInsert,
): Promise<DbResult<AlbumPhoto>> {
  const { data, error } = await client
    .from("album_photos")
    .insert(photo)
    .select(PHOTO_SELECT)
    .single();

  return toDbResult(data, error);
}

export async function createAlbumPhotos(
  client: SupabaseClient,
  photos: AlbumPhotoInsert[],
): Promise<DbResult<AlbumPhoto[]>> {
  const { data, error } = await client
    .from("album_photos")
    .insert(photos)
    .select(PHOTO_SELECT);

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(data ?? []);
}

export async function updateAlbumPhoto(
  client: SupabaseClient,
  id: string,
  updates: AlbumPhotoUpdate,
): Promise<DbResult<AlbumPhoto>> {
  const { data, error } = await client
    .from("album_photos")
    .update(updates)
    .eq("id", id)
    .select(PHOTO_SELECT)
    .single();

  return toDbResult(data, error);
}

export async function deleteAlbumPhoto(
  client: SupabaseClient,
  id: string,
): Promise<DbResult<null>> {
  const { error } = await client.from("album_photos").delete().eq("id", id);

  if (error) {
    return failDbResult(error);
  }

  return okDbResult(null);
}

export interface PhotoOrderUpdate {
  id: string;
  display_order: number;
}

export async function reorderAlbumPhotos(
  client: SupabaseClient,
  albumId: string,
  orderUpdates: PhotoOrderUpdate[],
): Promise<DbResult<AlbumPhoto[]>> {
  const updates = await Promise.all(
    orderUpdates.map(({ id, display_order }) =>
      client
        .from("album_photos")
        .update({ display_order })
        .eq("id", id)
        .eq("album_id", albumId)
        .select(PHOTO_SELECT)
        .single(),
    ),
  );

  const failedUpdate = updates.find((result) => result.error);

  if (failedUpdate?.error) {
    return failDbResult(failedUpdate.error);
  }

  const photos = updates
    .map((result) => result.data)
    .filter((photo): photo is AlbumPhoto => photo !== null)
    .sort((a, b) => a.display_order - b.display_order);

  return okDbResult(photos);
}

export async function setAlbumCoverPhoto(
  client: SupabaseClient,
  albumId: string,
  photoId: string,
): Promise<DbResult<AlbumPhoto>> {
  await client
    .from("album_photos")
    .update({ is_cover: false })
    .eq("album_id", albumId);

  const { data, error } = await client
    .from("album_photos")
    .update({ is_cover: true })
    .eq("id", photoId)
    .eq("album_id", albumId)
    .select(PHOTO_SELECT)
    .single();

  if (error) {
    return failDbResult(error);
  }

  const albumUpdate = await client
    .from("albums")
    .update({ cover_photo_id: photoId })
    .eq("id", albumId);

  if (albumUpdate.error) {
    return failDbResult(albumUpdate.error);
  }

  return okDbResult(data);
}
