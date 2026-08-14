import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { AlbumPreviewViewer } from "@/components/album/preview/album-preview-viewer";
import { requireAlbumPreview } from "@/src/lib/album-preview/load-album-for-preview";

export const metadata: Metadata = {
  title: "Pré-visualização",
  description: "Pré-visualização do seu Álbum de Memórias.",
};

interface AlbumPreviewPageProps {
  searchParams: Promise<{ album?: string }>;
}

export default async function AlbumPreviewPage({
  searchParams,
}: AlbumPreviewPageProps) {
  const { album: albumId } = await searchParams;
  const preview = await requireAlbumPreview(albumId);

  return (
    <div className="min-h-full bg-background py-10 sm:py-16">
      <Container>
        <AlbumPreviewViewer
          model={preview.model}
          albumId={preview.albumId}
        />
      </Container>
    </div>
  );
}
