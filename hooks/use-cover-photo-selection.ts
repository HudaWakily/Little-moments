"use client";

import { useCallback } from "react";
import { useFormContext } from "react-hook-form";
import { useAlbumSession } from "@/components/album/album-session-provider";
import {
  resolveCoverPhoto,
  validateCoverSelection,
} from "@/lib/album/cover-photo-selection";
import type { AlbumFormValues } from "@/lib/album/album-form-schema";

export function useCoverPhotoSelection() {
  const { watch, setValue, setError, clearErrors } = useFormContext<AlbumFormValues>();
  const { setCoverPhotoId: setSessionCoverPhotoId } = useAlbumSession();

  const photos = watch("photos");
  const coverPhotoId = watch("coverPhotoId");

  const selectedPhoto = resolveCoverPhoto(photos, coverPhotoId);

  const selectCoverPhoto = useCallback(
    (photoId: string) => {
      setValue("coverPhotoId", photoId, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setSessionCoverPhotoId(photoId);
      clearErrors("coverPhotoId");
    },
    [setValue, setSessionCoverPhotoId, clearErrors],
  );

  const clearCoverPhoto = useCallback(() => {
    setValue("coverPhotoId", "", { shouldDirty: true });
    setSessionCoverPhotoId(null);
  }, [setValue, setSessionCoverPhotoId]);

  const validateSelection = useCallback(() => {
    const error = validateCoverSelection(coverPhotoId, photos);

    if (error) {
      setError("coverPhotoId", { message: error });
      return false;
    }

    clearErrors("coverPhotoId");
    return true;
  }, [coverPhotoId, photos, setError, clearErrors]);

  const isSelected = useCallback(
    (photoId: string) => coverPhotoId === photoId,
    [coverPhotoId],
  );

  return {
    photos,
    coverPhotoId,
    selectedPhoto,
    selectCoverPhoto,
    clearCoverPhoto,
    validateSelection,
    isSelected,
  };
}
