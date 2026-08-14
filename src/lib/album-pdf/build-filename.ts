import type { AlbumRenderModel } from "@/src/lib/album-engine/types";

function slugifyTitle(title: string): string {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function buildAlbumPdfFilename(model: AlbumRenderModel): string {
  const slug = slugifyTitle(model.metadata.albumTitle) || "Album";

  return `LittleMoments-${slug}.pdf`;
}
