import { STORAGE_BUCKETS } from "@/lib/supabase/types";

export const ALBUM_STORAGE_FILES = {
  cover: "cover.jpg",
  photoPrefix: "photo-",
} as const;

export function getAlbumStorageFolder(albumId: string): string {
  return albumId;
}

export function getAlbumCoverPath(albumId: string): string {
  return `${getAlbumStorageFolder(albumId)}/${ALBUM_STORAGE_FILES.cover}`;
}

export function getAlbumPhotoPath(albumId: string, order: number): string {
  const paddedOrder = String(order).padStart(2, "0");
  return `${getAlbumStorageFolder(albumId)}/${ALBUM_STORAGE_FILES.photoPrefix}${paddedOrder}.jpg`;
}

export function getAlbumImagePublicUrl(
  supabaseUrl: string,
  storagePath: string,
): string {
  return `${supabaseUrl}/storage/v1/object/public/${STORAGE_BUCKETS.albumImages}/${storagePath}`;
}

export function getAlbumImageStorageUrl(
  supabaseUrl: string,
  storagePath: string,
): string {
  return `${supabaseUrl}/storage/v1/object/${STORAGE_BUCKETS.albumImages}/${storagePath}`;
}
