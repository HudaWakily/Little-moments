"use client";

import { cn } from "@/lib/utils";

interface PhotoCountBadgeProps {
  count: number;
  max: number;
  className?: string;
}

function formatPhotoCount(count: number): string {
  if (count === 0) return "Nenhuma foto selecionada";
  if (count === 1) return "1 foto selecionada";
  return `${count} fotos selecionadas`;
}

export function PhotoCountBadge({ count, max, className }: PhotoCountBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-brand-border/80 bg-brand-surface px-4 py-1.5 text-sm shadow-sm",
        className,
      )}
    >
      <span className="font-semibold text-brand-text">{formatPhotoCount(count)}</span>
      <span className="text-brand-muted">·</span>
      <span className="text-brand-muted">máx. {max}</span>
    </div>
  );
}
