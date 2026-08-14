import { isSupabaseConfigured } from "@/lib/supabase/client";
import { saveAlbumPhotos } from "@/src/lib/upload/save-album-photos";
import {
  UPLOAD_MESSAGES,
  type UploadAlbumImagesInput,
  type UploadAlbumImagesResult,
  type UploadedPhotoRecord,
} from "@/src/lib/upload/types";
import {
  createUploadClient,
  removeAlbumStorageFolder,
  uploadFileWithRetry,
} from "@/src/lib/upload/upload-file";
import { calculateProgress, prepareUploadQueue } from "@/src/lib/upload/utils";

export async function uploadAlbumImages(
  input: UploadAlbumImagesInput,
): Promise<UploadAlbumImagesResult> {
  const { albumId, photos, coverPhotoId, onProgress } = input;

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error: UPLOAD_MESSAGES.notConfigured,
      coverPhotoId: null,
    };
  }

  if (!albumId) {
    return {
      success: false,
      error: UPLOAD_MESSAGES.missingAlbum,
      coverPhotoId: null,
    };
  }

  if (photos.length === 0) {
    return {
      success: false,
      error: UPLOAD_MESSAGES.missingPhotos,
      coverPhotoId: null,
    };
  }

  let queue;

  try {
    queue = prepareUploadQueue(albumId, photos, coverPhotoId);
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : UPLOAD_MESSAGES.missingCover,
      coverPhotoId: null,
    };
  }

  const client = createUploadClient();
  const uploadedPhotos: UploadedPhotoRecord[] = [];
  const total = queue.length;

  onProgress?.(
    calculateProgress(0, total, queue[0]?.label ?? "", "uploading"),
  );

  await removeAlbumStorageFolder(client, albumId);

  for (let index = 0; index < queue.length; index += 1) {
    const item = queue[index];

    onProgress?.(
      calculateProgress(index + 1, total, item.label, "uploading"),
    );

    const uploadResult = await uploadFileWithRetry(
      client,
      item.storagePath,
      item.file,
    );

    if (!uploadResult.success) {
      onProgress?.(
        calculateProgress(index, total, item.label, "error"),
      );

      return {
        success: false,
        error: `${item.label}: ${uploadResult.error ?? UPLOAD_MESSAGES.uploadFailed}`,
        coverPhotoId: null,
      };
    }

    uploadedPhotos.push({
      localPhotoId: item.localPhotoId,
      storagePath: item.storagePath,
      imageUrl: item.storagePath,
      displayOrder: item.displayOrder,
      isCover: item.isCover,
    });
  }

  onProgress?.(
    calculateProgress(total, total, "Salvando álbum...", "saving"),
  );

  const saveResult = await saveAlbumPhotos(client, albumId, uploadedPhotos);

  if (!saveResult.success) {
    onProgress?.(
      calculateProgress(total, total, "Salvando álbum...", "error"),
    );

    return {
      success: false,
      error: saveResult.error ?? UPLOAD_MESSAGES.saveFailed,
      coverPhotoId: null,
    };
  }

  onProgress?.(
    calculateProgress(total, total, "Concluído", "complete"),
  );

  return {
    success: true,
    error: null,
    coverPhotoId: saveResult.coverPhotoId,
  };
}
