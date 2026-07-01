import { z } from "zod";
import { PHOTO_UPLOAD, PHOTO_UPLOAD_MESSAGES } from "@/lib/album/photo-upload-config";

export const albumPhotoSchema = z.object({
  id: z.string(),
  file: z.custom<File>((value) => value instanceof File, {
    message: "Arquivo inválido.",
  }),
  previewUrl: z.string(),
});

export const albumFormSchema = z.object({
  childName: z
    .string()
    .trim()
    .min(1, "O nome da criança é obrigatório."),
  birthDate: z.string().optional(),
  albumTitle: z
    .string()
    .trim()
    .min(1, "O título do álbum é obrigatório."),
  photos: z
    .array(albumPhotoSchema)
    .max(PHOTO_UPLOAD.maxFiles, PHOTO_UPLOAD_MESSAGES.maxFilesReached),
});

export const albumInfoStepSchema = albumFormSchema.pick({
  childName: true,
  birthDate: true,
  albumTitle: true,
});

export const albumPhotosStepSchema = albumFormSchema.pick({
  photos: true,
});

export type AlbumFormValues = z.infer<typeof albumFormSchema>;

export const photoFileSchema = z
  .instanceof(File)
  .refine(
    (file) => file.size <= PHOTO_UPLOAD.maxSizeBytes,
    PHOTO_UPLOAD_MESSAGES.fileTooLarge("Arquivo"),
  )
  .refine(
    (file) =>
      PHOTO_UPLOAD.acceptedMimeTypes.includes(
        file.type as (typeof PHOTO_UPLOAD.acceptedMimeTypes)[number],
      ),
    PHOTO_UPLOAD_MESSAGES.invalidFormat("Arquivo"),
  );
