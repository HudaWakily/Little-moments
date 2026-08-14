"use client";

import { useEffect } from "react";

export function AlbumPrintReadyMarker() {
  useEffect(() => {
    async function markReady() {
      const images = Array.from(document.images);

      await Promise.all(
        images.map(
          (image) =>
            new Promise<void>((resolve) => {
              if (image.complete) {
                resolve();
                return;
              }

              image.addEventListener("load", () => resolve(), { once: true });
              image.addEventListener("error", () => resolve(), { once: true });
            }),
        ),
      );

      const root = document.querySelector(".album-print-root");

      if (root) {
        root.setAttribute("data-album-print-ready", "true");
      }
    }

    void markReady();
  }, []);

  return null;
}
