import { buildAlbumRenderModel } from "@/src/lib/album-engine/engine";
import { loadTheme } from "@/src/lib/album-engine/loadTheme";
import type { AlbumInput, AlbumPhoto, AlbumRenderModel } from "@/src/lib/album-engine/types";
import {
  createPreviewSupabaseClient,
  resolveStorageImageUrls,
} from "@/src/lib/album-preview/storage-urls";
import type { Album, AlbumPhoto as DbAlbumPhoto } from "@/lib/supabase/types";

export interface LoadedAlbumRenderModel {
  albumId: string;
  model: AlbumRenderModel;
}

function mapPhotosToEngine(
  photos: DbAlbumPhoto[],
  urlMap: Record<string, string>,
): AlbumPhoto[] {
  const result: AlbumPhoto[] = [];

  for (const photo of photos) {
    const url = urlMap[photo.image_url];

    if (!url) {
      continue;
    }

    result.push({
      id: photo.id,
      url,
      displayOrder: photo.display_order,
      isCover: photo.is_cover,
    });
  }

  return result;
}

function buildAlbumInput(album: Album, coverPhotoId: string | null): AlbumInput {
  return {
    id: album.id,
    themeId: album.theme_id,
    albumTitle: album.album_title,
    childName: album.child_name,
    birthDate: album.birth_date,
    birthPlace: album.birth_place,
    motherName: album.mother_name,
    currentAge: album.current_age,
    coverPhotoId,
  };
}

export async function loadAlbumRenderModelById(
  albumId: string,
): Promise<LoadedAlbumRenderModel | null> {
  if (!albumId) {
    return null;
  }

  const supabase = await createPreviewSupabaseClient();

  const { data: album, error: albumError } = await supabase
    .from("albums")
    .select("*")
    .eq("id", albumId)
    .maybeSingle();

  if (albumError || !album) {
    return null;
  }

  const { data: photos, error: photosError } = await supabase
    .from("album_photos")
    .select("*")
    .eq("album_id", albumId)
    .order("display_order", { ascending: true });

  if (photosError || !photos || photos.length === 0) {
    return null;
  }

  const urlMap = await resolveStorageImageUrls(
    supabase,
    photos.map((photo) => photo.image_url),
  );

  const enginePhotos = mapPhotosToEngine(photos, urlMap);

  if (enginePhotos.length === 0) {
    return null;
  }

  const coverPhoto = photos.find((photo) => photo.is_cover);

  try {
    const theme = loadTheme(album.theme_id);
    const model = buildAlbumRenderModel({
      album: buildAlbumInput(album, coverPhoto?.id ?? null),
      theme,
      photos: enginePhotos,
    });

    return { albumId, model };
  } catch {
    return null;
  }
}

export async function loadFirstAlbumRenderModel(): Promise<LoadedAlbumRenderModel | null> {
  const supabase = await createPreviewSupabaseClient();

  const { data: albums, error } = await supabase
    .from("albums")
    .select("id")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error || !albums || albums.length === 0) {
    return null;
  }

  for (const album of albums) {
    const loaded = await loadAlbumRenderModelById(album.id);

    if (loaded) {
      return loaded;
    }
  }

  return null;
}

export async function loadAlbumEngineDebug(
  albumId?: string,
): Promise<LoadedAlbumRenderModel | null> {
  if (albumId) {
    return loadAlbumRenderModelById(albumId);
  }

  return loadFirstAlbumRenderModel();
}
