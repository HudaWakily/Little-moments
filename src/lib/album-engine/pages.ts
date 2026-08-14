import { buildStickersForPage } from "@/src/lib/album-engine/stickers";
import {
  AlbumEngineError,
  PHOTO_PAGE_BACKGROUND,
  type AlbumInput,
  type AlbumPhoto,
  type PhotoPage,
  type PhotoSlot,
  type Theme,
} from "@/src/lib/album-engine/types";

function chunkArray<T>(items: T[], size: number): T[][] {
  if (size <= 0) {
    return [];
  }

  const chunks: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

function sortPhotosByDisplayOrder(photos: AlbumPhoto[]): AlbumPhoto[] {
  return [...photos].sort((a, b) => a.displayOrder - b.displayOrder);
}

function resolveCoverPhoto(
  photos: AlbumPhoto[],
  coverPhotoId: string | null,
): AlbumPhoto | null {
  if (photos.length === 0) {
    return null;
  }

  if (coverPhotoId) {
    const selected = photos.find((photo) => photo.id === coverPhotoId);
    if (selected) {
      return selected;
    }
  }

  const markedCover = photos.find((photo) => photo.isCover);
  if (markedCover) {
    return markedCover;
  }

  return photos[0] ?? null;
}

function excludeCoverPhoto(
  photos: AlbumPhoto[],
  coverPhotoId: string | null,
): AlbumPhoto[] {
  const coverPhoto = resolveCoverPhoto(photos, coverPhotoId);

  if (!coverPhoto) {
    return photos;
  }

  return photos.filter((photo) => photo.id !== coverPhoto.id);
}

function buildThreePhotoLayout(
  pageMargin: number,
  gap: number,
): Array<Omit<PhotoSlot, "photo">> {
  const innerWidth = 100 - pageMargin * 2;
  const innerHeight = 100 - pageMargin * 2;
  const topHeight = innerHeight * 0.54;
  const bottomHeight = innerHeight - topHeight - gap;
  const halfWidth = (innerWidth - gap) / 2;

  return [
    {
      x: pageMargin,
      y: pageMargin,
      width: innerWidth,
      height: topHeight,
      objectFit: "cover",
    },
    {
      x: pageMargin,
      y: pageMargin + topHeight + gap,
      width: halfWidth,
      height: bottomHeight,
      objectFit: "cover",
    },
    {
      x: pageMargin + halfWidth + gap,
      y: pageMargin + topHeight + gap,
      width: halfWidth,
      height: bottomHeight,
      objectFit: "cover",
    },
  ];
}

function buildPhotoSlots(
  photos: AlbumPhoto[],
  photosPerPage: number,
  pageMargin: number,
  gap: number,
): PhotoSlot[] {
  if (photosPerPage !== 3) {
    throw new AlbumEngineError(
      "As páginas de fotos suportam exatamente 3 fotos por página.",
    );
  }

  const layout = buildThreePhotoLayout(pageMargin, gap);

  return layout.map((slot, index) => ({
    ...slot,
    photo: photos[index] ?? null,
  }));
}

export function buildPhotoPages(
  album: AlbumInput,
  theme: Theme,
  photos: AlbumPhoto[],
): PhotoPage[] {
  const innerPhotos = excludeCoverPhoto(
    sortPhotosByDisplayOrder(photos),
    album.coverPhotoId,
  );
  const { photosPerPage, margin: pageMargin, gap } = theme.pagesLayout.photoPages;

  if (innerPhotos.length === 0) {
    return [];
  }

  const photoGroups = chunkArray(innerPhotos, photosPerPage);

  return photoGroups.map((group, index) => ({
    pageNumber: index + 1,
    type: "photo" as const,
    photos: group,
    photoSlots: buildPhotoSlots(group, photosPerPage, pageMargin, gap),
    stickers: buildStickersForPage(theme, index, pageMargin),
    backgroundColor: PHOTO_PAGE_BACKGROUND,
    pageMargin,
    gap,
  }));
}
