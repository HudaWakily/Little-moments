import { PDFDocument } from "pdf-lib";
import {
  A5_HEIGHT_PT,
  A5_WIDTH_PT,
  PDF_RENDER_DEVICE_SCALE,
  PREVIEW_PAGE_HEIGHT_PX,
  PREVIEW_PAGE_WIDTH_PX,
} from "@/src/lib/album-pdf/constants";
import { buildAlbumPdfFilename } from "@/src/lib/album-pdf/build-filename";
import type { AlbumRenderModel } from "@/src/lib/album-engine/types";

function resolveAppBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.APP_URL ??
    "http://localhost:3000"
  );
}

async function waitForPrintDocument(page: import("playwright").Page): Promise<void> {
  await page.waitForSelector('[data-album-print-ready="true"]', {
    timeout: 120_000,
  });

  await page.evaluate(async () => {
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
  });

  await page.waitForTimeout(250);
}

export interface GeneratedAlbumPdf {
  buffer: Buffer;
  filename: string;
  pageCount: number;
}

export async function generateAlbumPdf(
  albumId: string,
  model: AlbumRenderModel,
): Promise<GeneratedAlbumPdf> {
  const { chromium } = await import("playwright");
  const baseUrl = resolveAppBaseUrl();
  const printUrl = `${baseUrl}/album/print?album=${encodeURIComponent(albumId)}`;

  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const context = await browser.newContext({
      viewport: {
        width: PREVIEW_PAGE_WIDTH_PX,
        height: PREVIEW_PAGE_HEIGHT_PX,
      },
      deviceScaleFactor: PDF_RENDER_DEVICE_SCALE,
    });
    const page = await context.newPage();

    await page.goto(printUrl, {
      waitUntil: "networkidle",
      timeout: 120_000,
    });

    await waitForPrintDocument(page);

    const pageCount = model.pageCount;
    const pdfDoc = await PDFDocument.create();

    for (let pageIndex = 0; pageIndex < pageCount; pageIndex += 1) {
      const pageLocator = page.locator(
        `[data-album-print-page="${pageIndex}"]`,
      );
      const pngBytes = await pageLocator.screenshot({ type: "png" });
      const pdfPage = pdfDoc.addPage([A5_WIDTH_PT, A5_HEIGHT_PT]);
      const image = await pdfDoc.embedPng(pngBytes);

      pdfPage.drawImage(image, {
        x: 0,
        y: 0,
        width: A5_WIDTH_PT,
        height: A5_HEIGHT_PT,
      });
    }

    const pdfBytes = await pdfDoc.save();

    return {
      buffer: Buffer.from(pdfBytes),
      filename: buildAlbumPdfFilename(model),
      pageCount,
    };
  } finally {
    await browser.close();
  }
}
