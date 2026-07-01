"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PhotoCard } from "@/components/album/photos/photo-card";
import { reorderPhotos } from "@/lib/album/process-photo-files";
import type { AlbumPhoto } from "@/types";

interface PhotoGridProps {
  photos: AlbumPhoto[];
  onReorder: (photos: AlbumPhoto[]) => void;
  onDelete: (id: string) => void;
}

export function PhotoGrid({ photos, onReorder, onDelete }: PhotoGridProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);

  function handleDragEnd() {
    setDraggedId(null);
    setDropTargetId(null);
  }

  function handleDrop(targetId: string) {
    if (!draggedId) return;

    onReorder(reorderPhotos(photos, draggedId, targetId));
    handleDragEnd();
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <PhotoCard
              photo={photo}
              index={index}
              isDragging={draggedId === photo.id}
              isDropTarget={dropTargetId === photo.id && draggedId !== photo.id}
              onDelete={onDelete}
              onDragStart={setDraggedId}
              onDragOver={setDropTargetId}
              onDragEnd={handleDragEnd}
              onDrop={handleDrop}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
