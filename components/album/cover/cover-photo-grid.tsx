"use client";

import { CoverPhotoCard } from "@/components/album/cover/cover-photo-card";
import type { AlbumPhoto } from "@/types";

interface CoverPhotoGridProps {
  photos: AlbumPhoto[];
  selectedPhotoId?: string;
  onSelect: (photoId: string) => void;
}

export function CoverPhotoGrid({
  photos,
  selectedPhotoId,
  onSelect,
}: CoverPhotoGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {photos.map((photo, index) => (
        <CoverPhotoCard
          key={photo.id}
          photo={photo}
          index={index}
          isSelected={selectedPhotoId === photo.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
