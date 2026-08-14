"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { AlbumPhoto } from "@/types";

interface CoverPhotoCardProps {
  photo: AlbumPhoto;
  index: number;
  isSelected: boolean;
  onSelect: (photoId: string) => void;
}

export function CoverPhotoCard({
  photo,
  index,
  isSelected,
  onSelect,
}: CoverPhotoCardProps) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(photo.id)}
      aria-pressed={isSelected}
      aria-label={`Selecionar foto ${index + 1} como capa`}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border-2 bg-brand-surface text-left shadow-sm",
        "transition-all duration-300 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
        isSelected
          ? "border-brand-primary shadow-md shadow-brand-primary/20 scale-[1.02]"
          : "border-brand-border/80 hover:border-brand-primary/50 hover:scale-[1.02] hover:shadow-md hover:shadow-brand-primary/10",
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-brand-accent/20">
        <Image
          src={photo.previewUrl}
          alt={`Foto ${index + 1}`}
          fill
          className={cn(
            "object-cover transition-transform duration-500",
            isSelected ? "scale-105" : "group-hover:scale-105",
          )}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
          unoptimized
        />

        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-primary/15"
            aria-hidden="true"
          />
        )}

        {isSelected && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-1 text-xs font-bold text-white shadow-md"
          >
            <Check className="h-3 w-3" aria-hidden="true" />
            Capa
          </motion.div>
        )}

        {isSelected && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white shadow-md"
            aria-hidden="true"
          >
            <Check className="h-4 w-4" strokeWidth={3} />
          </motion.div>
        )}
      </div>

      <div className="px-3 py-2">
        <span
          className={cn(
            "text-xs font-medium transition-colors duration-300",
            isSelected ? "text-brand-primary" : "text-brand-muted",
          )}
        >
          Foto {index + 1}
        </span>
      </div>
    </motion.button>
  );
}
