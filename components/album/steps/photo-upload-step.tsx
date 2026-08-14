"use client";

import { useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { PhotoCountBadge } from "@/components/album/photos/photo-count-badge";
import { PhotoDropzone } from "@/components/album/photos/photo-dropzone";
import { PhotoEmptyState } from "@/components/album/photos/photo-empty-state";
import { PhotoGrid } from "@/components/album/photos/photo-grid";
import { useAlbumSession } from "@/components/album/album-session-provider";
import type { AlbumFormValues } from "@/lib/album/album-form-schema";
import { PHOTO_UPLOAD } from "@/lib/album/photo-upload-config";
import { shouldClearCoverPhoto } from "@/lib/album/cover-photo-selection";
import {
  processPhotoFiles,
  revokePhotoPreview,
} from "@/lib/album/process-photo-files";
import type { AlbumPhoto } from "@/types";

export function PhotoUploadStep() {
  const { watch, setValue, clearErrors } = useFormContext<AlbumFormValues>();
  const { setCoverPhotoId } = useAlbumSession();
  const photos = watch("photos");
  const coverPhotoId = watch("coverPhotoId");
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);

  const isMaxReached = photos.length >= PHOTO_UPLOAD.maxFiles;

  const photosRef = useRef(photos);
  photosRef.current = photos;

  useEffect(() => {
    return () => {
      photosRef.current.forEach(revokePhotoPreview);
    };
  }, []);

  function addPhotos(files: File[]) {
    const { photos: newPhotos, errors } = processPhotoFiles(files, photos);

    if (errors.length > 0) {
      setUploadErrors(errors);
    } else {
      setUploadErrors([]);
    }

    if (newPhotos.length > 0) {
      setValue("photos", [...photos, ...newPhotos], { shouldDirty: true });
    }
  }

  function removePhoto(id: string) {
    const photo = photos.find((item) => item.id === id);

    if (photo) {
      revokePhotoPreview(photo);
    }

    if (shouldClearCoverPhoto(id, coverPhotoId)) {
      setValue("coverPhotoId", "", { shouldDirty: true });
      setCoverPhotoId(null);
      clearErrors("coverPhotoId");
    }

    setValue(
      "photos",
      photos.filter((item) => item.id !== id),
      { shouldDirty: true },
    );
    setUploadErrors([]);
  }

  function handleReorder(reorderedPhotos: AlbumPhoto[]) {
    setValue("photos", reorderedPhotos, { shouldDirty: true });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-text sm:text-3xl">
            Envio de fotos
          </h2>
          <p className="mt-2 text-brand-muted">
            Selecione as fotos que farão parte do seu Álbum de Memórias. Você
            pode reordená-las arrastando.
          </p>
        </div>
        <PhotoCountBadge count={photos.length} max={PHOTO_UPLOAD.maxFiles} />
      </div>

      <PhotoDropzone onFilesSelected={addPhotos} disabled={isMaxReached} />

      <AnimatePresence mode="wait">
        {uploadErrors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3"
            role="alert"
          >
            {uploadErrors.map((error) => (
              <p key={error} className="text-sm text-red-600">
                {error}
              </p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {photos.length === 0 ? (
        <PhotoEmptyState />
      ) : (
        <PhotoGrid photos={photos} onReorder={handleReorder} onDelete={removePhoto} />
      )}
    </div>
  );
}
