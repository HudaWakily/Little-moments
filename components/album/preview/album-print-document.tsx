import type { AlbumRenderModel } from "@/src/lib/album-engine/types";
import { PREVIEW_PAGE_HEIGHT_PX, PREVIEW_PAGE_WIDTH_PX } from "@/src/lib/album-pdf/constants";
import { AlbumPrintReadyMarker } from "@/components/album/preview/album-print-ready-marker";
import { AlbumRenderProvider } from "@/components/album/preview/album-render-context";
import { PreviewPageRenderer } from "@/components/album/preview/preview-page-renderer";

interface AlbumPrintDocumentProps {
  model: AlbumRenderModel;
}

export function AlbumPrintDocument({ model }: AlbumPrintDocumentProps) {
  return (
    <AlbumRenderProvider variant="export">
      <div
        className="album-print-root bg-white"
        data-album-print-ready="false"
      >
        <style>{`
          header,
          footer {
            display: none !important;
          }

          main {
            padding: 0 !important;
            margin: 0 !important;
          }

          body {
            background: #ffffff !important;
          }

          .album-print-root {
            background: #ffffff;
          }

          .album-print-page {
            width: ${PREVIEW_PAGE_WIDTH_PX}px;
            height: ${PREVIEW_PAGE_HEIGHT_PX}px;
            overflow: hidden;
            background: #ffffff;
          }
        `}</style>

        {model.pages.map((page) => (
          <div
            key={page.pageIndex}
            className="album-print-page"
            data-album-print-page={page.pageIndex}
          >
            <PreviewPageRenderer page={page} />
          </div>
        ))}

        <AlbumPrintReadyMarker />
      </div>
    </AlbumRenderProvider>
  );
}
