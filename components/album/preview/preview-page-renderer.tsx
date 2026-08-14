import type { RenderPage } from "@/src/lib/album-engine/types";
import { BackCoverPage } from "@/components/album/preview/pages/back-cover-page";
import { FrontCoverPage } from "@/components/album/preview/pages/front-cover-page";
import { InfoPageView } from "@/components/album/preview/pages/info-page-view";
import { PhotoPageView } from "@/components/album/preview/pages/photo-page-view";

interface PreviewPageRendererProps {
  page: RenderPage;
}

export function PreviewPageRenderer({ page }: PreviewPageRendererProps) {
  switch (page.kind) {
    case "cover":
      return <FrontCoverPage cover={page.data} />;
    case "info":
      return <InfoPageView page={page.data} />;
    case "photo":
      return <PhotoPageView page={page.data} />;
    case "back":
      return <BackCoverPage backCover={page.data} />;
    default:
      return null;
  }
}
