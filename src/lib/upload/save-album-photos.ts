import { getDatabaseErrorMessage } from "@/lib/database/errors";
import type { AlbumPhotoInsert, SupabaseClient } from "@/lib/supabase/types";
import type { UploadedPhotoRecord } from "@/src/lib/upload/types";

export async function clearAlbumPhotos(
  client: SupabaseClient,
  albumId: string,
): Promise<string | null> {
  const { error } = await client
    .from("album_photos")
    .delete()
    .eq("album_id", albumId);

  if (error) {
    return getDatabaseErrorMessage(error);
  }

  return null;
}

export async function saveAlbumPhotos(
  client: SupabaseClient,
  albumId: string,
  uploadedPhotos: UploadedPhotoRecord[],
): Promise<{ success: boolean; error: string | null; coverPhotoId: string | null }> {
  const clearError = await clearAlbumPhotos(client, albumId);

  if (clearError) {
    return { success: false, error: clearError, coverPhotoId: null };
  }

  const inserts: AlbumPhotoInsert[] = uploadedPhotos.map((photo) => ({
    album_id: albumId,
    image_url: photo.storagePath,
    display_order: photo.displayOrder,
    is_cover: photo.isCover,
  }));

  const { data, error } = await client
    .from("album_photos")
    .insert(inserts)
    .select("id, is_cover");

  if (error) {
    return {
      success: false,
      error: getDatabaseErrorMessage(error),
      coverPhotoId: null,
    };
  }

  const coverRow = data?.find((row) => row.is_cover);

  if (coverRow) {
    const albumUpdate = await client
      .from("albums")
      .update({ cover_photo_id: coverRow.id })
      .eq("id", albumId);

    if (albumUpdate.error) {
      return {
        success: false,
        error: getDatabaseErrorMessage(albumUpdate.error),
        coverPhotoId: null,
      };
    }
  }

  return {
    success: true,
    error: null,
    coverPhotoId: coverRow?.id ?? null,
  };
}
