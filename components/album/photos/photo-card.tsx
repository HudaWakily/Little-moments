"use client";

import Image from "next/image";
import { GripVertical, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AlbumPhoto } from "@/types";

interface PhotoCardProps {
  photo: AlbumPhoto;
  index: number;
  isDragging: boolean;
  isDropTarget: boolean;
  onDelete: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragOver: (id: string) => void;
  onDragEnd: () => void;
  onDrop: (id: string) => void;
}

export function PhotoCard({
  photo,
  index,
  isDragging,
  isDropTarget,
  onDelete,
  onDragStart,
  onDragOver,
  onDragEnd,
  onDrop,
}: PhotoCardProps) {
  function handleDragStart(event: React.DragEvent<HTMLButtonElement>) {
    event.stopPropagation();
    event.dataTransfer.effectAllowed = "move";
    onDragStart(photo.id);
  }

  return (
    <article
      onDragOver={(event) => {
        event.preventDefault();
        onDragOver(photo.id);
      }}
      onDrop={(event) => {
        event.preventDefault();
        onDrop(photo.id);
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-brand-surface shadow-sm",
        "transition-all duration-300 ease-out",
        isDragging && "scale-95 opacity-50",
        isDropTarget && "border-brand-primary ring-2 ring-brand-primary/30",
        !isDragging && "hover:scale-[1.02] hover:shadow-md hover:shadow-brand-primary/10",
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-brand-accent/20">
        <Image
          src={photo.previewUrl}
          alt={`Foto ${index + 1}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
          unoptimized
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/40 to-transparent p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            draggable
            aria-label={`Reordenar foto ${index + 1}`}
            onDragStart={handleDragStart}
            onDragEnd={onDragEnd}
            className="flex h-8 w-8 cursor-grab items-center justify-center rounded-full bg-white/90 text-brand-text shadow-sm active:cursor-grabbing"
          >
            <GripVertical className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={`Remover foto ${index + 1}`}
            onClick={() => onDelete(photo.id)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-500 shadow-sm transition-colors hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-xs font-medium text-brand-muted">
          Foto {index + 1}
        </span>
        <button
          type="button"
          draggable
          aria-label={`Reordenar foto ${index + 1}`}
          onDragStart={handleDragStart}
          onDragEnd={onDragEnd}
          className="flex h-8 w-8 cursor-grab items-center justify-center rounded-full text-brand-muted active:cursor-grabbing sm:hidden"
        >
          <GripVertical className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
