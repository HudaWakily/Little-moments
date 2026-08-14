import type { AlbumPhoto } from "@/types";

export const UPLOAD_CONFIG = {
  bucket: "album-images",
  maxRetries: 3,
  retryDelayMs: 1000,
  contentType: "image/jpeg",
} as const;

export const UPLOAD_MESSAGES = {
  notConfigured: "Supabase não está configurado. Verifique o arquivo .env.local.",
  missingAlbum: "Álbum não encontrado. Volte e tente novamente.",
  missingCover: "Selecione uma foto para a capa do álbum.",
  missingPhotos: "Adicione pelo menos uma foto ao álbum.",
  uploadFailed: "Falha ao enviar as fotos. Tente novamente.",
  saveFailed: "Falha ao salvar as fotos no álbum. Tente novamente.",
  coverLabel: "Capa",
} as const;

export type UploadStatus =
  | "idle"
  | "uploading"
  | "saving"
  | "complete"
  | "error";

export interface UploadQueueItem {
  localPhotoId: string;
  file: File;
  storagePath: string;
  displayOrder: number;
  isCover: boolean;
  label: string;
}

export interface UploadProgress {
  status: UploadStatus;
  current: number;
  total: number;
  percentage: number;
  currentLabel: string;
}

export interface UploadedPhotoRecord {
  localPhotoId: string;
  storagePath: string;
  imageUrl: string;
  displayOrder: number;
  isCover: boolean;
}

export interface UploadAlbumImagesInput {
  albumId: string;
  photos: AlbumPhoto[];
  coverPhotoId: string;
  onProgress?: (progress: UploadProgress) => void;
}

export interface UploadAlbumImagesResult {
  success: boolean;
  error: string | null;
  coverPhotoId: string | null;
}

export interface UploadFileResult {
  success: boolean;
  error: string | null;
}
