import {
  getAlbumCoverPath,
  getAlbumPhotoPath,
} from "@/lib/database/storage-paths";
import type { AlbumPhoto } from "@/types";
import type { UploadProgress } from "@/src/lib/upload/types";
import { UPLOAD_MESSAGES, type UploadQueueItem } from "@/src/lib/upload/types";

export function prepareUploadQueue(
  albumId: string,
  photos: AlbumPhoto[],
  coverPhotoId: string,
): UploadQueueItem[] {
  const coverIndex = photos.findIndex((photo) => photo.id === coverPhotoId);

  if (coverIndex === -1) {
    throw new Error(UPLOAD_MESSAGES.missingCover);
  }

  const coverPhoto = photos[coverIndex];
  const queue: UploadQueueItem[] = [
    {
      localPhotoId: coverPhoto.id,
      file: coverPhoto.file,
      storagePath: getAlbumCoverPath(albumId),
      displayOrder: coverIndex,
      isCover: true,
      label: UPLOAD_MESSAGES.coverLabel,
    },
  ];

  let photoSequence = 1;

  photos.forEach((photo, index) => {
    if (photo.id === coverPhotoId) {
      return;
    }

    queue.push({
      localPhotoId: photo.id,
      file: photo.file,
      storagePath: getAlbumPhotoPath(albumId, photoSequence),
      displayOrder: index,
      isCover: false,
      label: `Foto ${photoSequence}`,
    });

    photoSequence += 1;
  });

  return queue;
}

export function buildStorageImageUrl(supabaseUrl: string, storagePath: string): string {
  return `${supabaseUrl}/storage/v1/object/public/album-images/${storagePath}`;
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function calculateProgress(
  current: number,
  total: number,
  currentLabel: string,
  status: UploadProgress["status"],
): UploadProgress {
  const percentage = total === 0 ? 0 : Math.round((current / total) * 100);

  return {
    status,
    current,
    total,
    percentage,
    currentLabel,
  };
}
