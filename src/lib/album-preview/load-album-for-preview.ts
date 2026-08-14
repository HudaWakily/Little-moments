import { redirect } from "next/navigation";
import {
  loadAlbumRenderModelById,
  type LoadedAlbumRenderModel,
} from "@/src/lib/album-debug/load-album-engine-debug";

export type { LoadedAlbumRenderModel };
export type LoadedAlbumPreview = LoadedAlbumRenderModel;

export async function loadAlbumForPreview(
  albumId: string,
): Promise<LoadedAlbumRenderModel | null> {
  return loadAlbumRenderModelById(albumId);
}

export async function requireAlbumPreview(albumId: string | undefined) {
  if (!albumId) {
    redirect("/themes");
  }

  const preview = await loadAlbumForPreview(albumId);

  if (!preview) {
    redirect("/themes");
  }

  return preview;
}
