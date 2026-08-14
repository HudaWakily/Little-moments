"use client";

import { useFormContext } from "react-hook-form";
import { ImageIcon } from "lucide-react";
import { CoverPhotoGrid } from "@/components/album/cover/cover-photo-grid";
import { useCoverPhotoSelection } from "@/hooks/use-cover-photo-selection";
import type { AlbumFormValues } from "@/lib/album/album-form-schema";

export function CoverSelectionStep() {
  const {
    formState: { errors },
  } = useFormContext<AlbumFormValues>();

  const { photos, coverPhotoId, selectCoverPhoto } = useCoverPhotoSelection();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-brand-text sm:text-3xl">
          Escolha a foto da capa
        </h2>
        <p className="mt-2 text-brand-muted">
          Selecione a foto que vai aparecer na capa do seu Álbum de Memórias.
          Você pode alterar a escolha a qualquer momento.
        </p>
      </div>

      {photos.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-brand-border bg-brand-accent/20 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-secondary/20 text-brand-secondary-dark">
            <ImageIcon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-4 text-sm text-brand-muted">
            Nenhuma foto disponível. Volte e adicione fotos ao álbum.
          </p>
        </div>
      ) : (
        <CoverPhotoGrid
          photos={photos}
          selectedPhotoId={coverPhotoId}
          onSelect={selectCoverPhoto}
        />
      )}

      {errors.coverPhotoId?.message && (
        <p className="text-sm text-red-500" role="alert">
          {errors.coverPhotoId.message}
        </p>
      )}
    </div>
  );
}
