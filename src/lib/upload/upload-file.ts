import { createClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@/lib/supabase/types";
import { fileToJpegFile } from "@/src/lib/upload/convert-to-jpeg";
import {
  UPLOAD_CONFIG,
  UPLOAD_MESSAGES,
  type UploadFileResult,
} from "@/src/lib/upload/types";
import { delay } from "@/src/lib/upload/utils";

function getFileNameFromPath(storagePath: string): string {
  return storagePath.split("/").pop() ?? "photo.jpg";
}

export async function uploadFileWithRetry(
  client: SupabaseClient,
  storagePath: string,
  file: File,
  maxRetries: number = UPLOAD_CONFIG.maxRetries,
): Promise<UploadFileResult> {
  const jpegFile = await fileToJpegFile(file, getFileNameFromPath(storagePath));
  let lastError: string | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    const { error } = await client.storage
      .from(UPLOAD_CONFIG.bucket)
      .upload(storagePath, jpegFile, {
        upsert: true,
        contentType: UPLOAD_CONFIG.contentType,
        cacheControl: "3600",
      });

    if (!error) {
      return { success: true, error: null };
    }

    lastError = error.message;

    if (attempt < maxRetries) {
      await delay(UPLOAD_CONFIG.retryDelayMs * attempt);
    }
  }

  return {
    success: false,
    error: lastError ?? UPLOAD_MESSAGES.uploadFailed,
  };
}

export async function removeAlbumStorageFolder(
  client: SupabaseClient,
  albumId: string,
): Promise<void> {
  const { data: files } = await client.storage
    .from(UPLOAD_CONFIG.bucket)
    .list(albumId);

  if (!files || files.length === 0) {
    return;
  }

  const filePaths = files.map((file) => `${albumId}/${file.name}`);

  await client.storage.from(UPLOAD_CONFIG.bucket).remove(filePaths);
}

export function createUploadClient(): SupabaseClient {
  return createClient();
}
