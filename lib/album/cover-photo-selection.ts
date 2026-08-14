import type { AlbumPhoto } from "@/types";

export const COVER_SELECTION_MESSAGES = {
  required: "Selecione uma foto para a capa do álbum.",
  invalid: "A foto selecionada não é mais válida. Escolha outra foto.",
  noPhotos: "Adicione pelo menos uma foto antes de continuar.",
} as const;

export function validatePhotosStep(photos: AlbumPhoto[]): string | null {
  if (photos.length === 0) {
    return COVER_SELECTION_MESSAGES.noPhotos;
  }

  return null;
}

export function validateCoverSelection(
  coverPhotoId: string | undefined,
  photos: AlbumPhoto[],
): string | null {
  if (!coverPhotoId || coverPhotoId.trim() === "") {
    return COVER_SELECTION_MESSAGES.required;
  }

  const photoExists = photos.some((photo) => photo.id === coverPhotoId);

  if (!photoExists) {
    return COVER_SELECTION_MESSAGES.invalid;
  }

  return null;
}

export function resolveCoverPhoto(
  photos: AlbumPhoto[],
  coverPhotoId: string | undefined,
): AlbumPhoto | null {
  if (!coverPhotoId) {
    return null;
  }

  return photos.find((photo) => photo.id === coverPhotoId) ?? null;
}

export function shouldClearCoverPhoto(
  removedPhotoId: string,
  coverPhotoId: string | undefined,
): boolean {
  return coverPhotoId === removedPhotoId;
}
