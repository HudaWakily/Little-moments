import { PHOTO_UPLOAD, PHOTO_UPLOAD_MESSAGES } from "@/lib/album/photo-upload-config";
import { photoFileSchema } from "@/lib/album/album-form-schema";
import type { AlbumPhoto } from "@/types";

export interface ProcessPhotoFilesResult {
  photos: AlbumPhoto[];
  errors: string[];
}

function createAlbumPhoto(file: File): AlbumPhoto {
  return {
    id: crypto.randomUUID(),
    file,
    previewUrl: URL.createObjectURL(file),
  };
}

function validatePhotoFile(file: File): string | null {
  const result = photoFileSchema.safeParse(file);

  if (result.success) {
    return null;
  }

  const issue = result.error.issues[0];

  if (issue?.code === "custom" || issue?.message.includes("10 MB")) {
    return PHOTO_UPLOAD_MESSAGES.fileTooLarge(file.name);
  }

  return PHOTO_UPLOAD_MESSAGES.invalidFormat(file.name);
}

export function processPhotoFiles(
  files: File[],
  currentPhotos: AlbumPhoto[],
): ProcessPhotoFilesResult {
  const errors: string[] = [];
  const photos: AlbumPhoto[] = [];
  const remainingSlots = PHOTO_UPLOAD.maxFiles - currentPhotos.length;

  if (remainingSlots <= 0) {
    return { photos: [], errors: [PHOTO_UPLOAD_MESSAGES.maxFilesReached] };
  }

  const uniqueFiles = files.filter(
    (file, index, array) =>
      array.findIndex(
        (candidate) =>
          candidate.name === file.name &&
          candidate.size === file.size &&
          candidate.lastModified === file.lastModified,
      ) === index,
  );

  for (const file of uniqueFiles) {
    if (photos.length >= remainingSlots) {
      errors.push(PHOTO_UPLOAD_MESSAGES.maxFilesExceeded(remainingSlots));
      break;
    }

    const validationError = validatePhotoFile(file);

    if (validationError) {
      errors.push(validationError);
      continue;
    }

    const isDuplicate = currentPhotos.some(
      (photo) =>
        photo.file.name === file.name &&
        photo.file.size === file.size &&
        photo.file.lastModified === file.lastModified,
    );

    if (isDuplicate) {
      continue;
    }

    photos.push(createAlbumPhoto(file));
  }

  return { photos, errors };
}

export function revokePhotoPreview(photo: AlbumPhoto) {
  URL.revokeObjectURL(photo.previewUrl);
}

export function reorderPhotos(
  photos: AlbumPhoto[],
  draggedId: string,
  targetId: string,
): AlbumPhoto[] {
  if (draggedId === targetId) {
    return photos;
  }

  const draggedIndex = photos.findIndex((photo) => photo.id === draggedId);
  const targetIndex = photos.findIndex((photo) => photo.id === targetId);

  if (draggedIndex === -1 || targetIndex === -1) {
    return photos;
  }

  const nextPhotos = [...photos];
  const [draggedPhoto] = nextPhotos.splice(draggedIndex, 1);
  nextPhotos.splice(targetIndex, 0, draggedPhoto);

  return nextPhotos;
}
