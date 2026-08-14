import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlbumPrintDocument } from "@/components/album/preview/album-print-document";
import { loadAlbumForPreview } from "@/src/lib/album-preview/load-album-for-preview";

export const metadata: Metadata = {
  title: "Impressão do Álbum",
  robots: {
    index: false,
    follow: false,
  },
};

interface AlbumPrintPageProps {
  searchParams: Promise<{ album?: string }>;
}

export default async function AlbumPrintPage({
  searchParams,
}: AlbumPrintPageProps) {
  const { album: albumId } = await searchParams;

  if (!albumId) {
    notFound();
  }

  const preview = await loadAlbumForPreview(albumId);

  if (!preview) {
    notFound();
  }

  return <AlbumPrintDocument model={preview.model} />;
}
