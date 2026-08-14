"use client";

import { cn } from "@/lib/utils";
import { useAlbumRenderVariant } from "@/components/album/preview/album-render-context";

interface AlbumPageFrameProps {
  children: React.ReactNode;
  className?: string;
  pageClassName?: string;
}

export function AlbumPageFrame({
  children,
  className,
  pageClassName,
}: AlbumPageFrameProps) {
  const { variant } = useAlbumRenderVariant();
  const isExport = variant === "export";

  return (
    <div
      className={cn(
        "relative select-none",
        isExport
          ? "h-full w-full"
          : "relative mx-auto w-full max-w-[min(100%,28rem)]",
        className,
      )}
      data-album-page-frame
    >
      <div
        className={cn(
          "relative aspect-[148/210] overflow-hidden bg-white",
          isExport
            ? "h-full w-full rounded-xl ring-0 shadow-none"
            : "rounded-xl shadow-[0_24px_60px_-16px_rgba(74,74,74,0.22),0_12px_28px_-12px_rgba(74,74,74,0.12)] ring-1 ring-black/[0.06]",
          pageClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
