"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import type { AlbumRenderModel } from "@/src/lib/album-engine/types";
import { PreviewNavigation } from "@/components/album/preview/preview-navigation";
import { PreviewPageRenderer } from "@/components/album/preview/preview-page-renderer";
import { GeneratePdfButton } from "@/components/album/preview/generate-pdf-button";

interface AlbumPreviewViewerProps {
  model: AlbumRenderModel;
  albumId: string;
}

export function AlbumPreviewViewer({ model, albumId }: AlbumPreviewViewerProps) {
  const pages = model.pages;
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const totalPages = pages.length;
  const currentPage = pages[currentPageIndex];

  const goToPage = useCallback(
    (nextIndex: number, nextDirection: number) => {
      if (nextIndex < 0 || nextIndex >= totalPages) {
        return;
      }

      setDirection(nextDirection);
      setCurrentPageIndex(nextIndex);
    },
    [totalPages],
  );

  const goToPrevious = useCallback(() => {
    goToPage(currentPageIndex - 1, -1);
  }, [currentPageIndex, goToPage]);

  const goToNext = useCallback(() => {
    goToPage(currentPageIndex + 1, 1);
  }, [currentPageIndex, goToPage]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        goToPrevious();
      }

      if (event.key === "ArrowRight") {
        goToNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious]);

  if (!currentPage) {
    return null;
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
      <div className="mb-6 w-full text-center">
        <p className="mb-2 inline-flex items-center rounded-full bg-brand-accent/30 px-4 py-1.5 text-sm font-semibold text-brand-text">
          Pré-visualização
        </p>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-brand-text sm:text-3xl">
          {model.metadata.albumTitle}
        </h1>
        <p className="mt-2 text-sm text-brand-muted">
          {model.metadata.childName} · {model.theme.name}
        </p>
      </div>

      <div
        className="relative w-full touch-pan-y px-1 sm:max-w-[28rem] sm:px-0"
        aria-live="polite"
        aria-label={`Visualizador do álbum, página ${currentPageIndex + 1} de ${totalPages}`}
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={currentPage.pageIndex}
            custom={direction}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction >= 0 ? 40 : -40 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction >= 0 ? -40 : 40 }
            }
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            drag={prefersReducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) {
                goToNext();
              } else if (info.offset.x > 80) {
                goToPrevious();
              }
            }}
          >
            <PreviewPageRenderer page={currentPage} />
          </motion.div>
        </AnimatePresence>
      </div>

      <PreviewNavigation
        className="mt-8 w-full px-1 sm:max-w-[28rem]"
        currentPage={currentPageIndex}
        totalPages={totalPages}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />

      <GeneratePdfButton
        albumId={albumId}
        className="mt-6 flex w-full flex-col items-center px-1 sm:max-w-[28rem]"
      />

      <p className="mt-4 text-center text-xs text-brand-muted">
        Use as setas do teclado ou deslize para navegar · Álbum {albumId.slice(0, 8)}
      </p>
    </div>
  );
}
