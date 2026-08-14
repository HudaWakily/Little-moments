import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { loadAlbumEngineDebug } from "@/src/lib/album-debug/load-album-engine-debug";

export const dynamic = "force-dynamic";

interface AlbumEngineDebugPageProps {
  searchParams: Promise<{ album?: string }>;
}

export default async function AlbumEngineDebugPage({
  searchParams,
}: AlbumEngineDebugPageProps) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const { album: albumId } = await searchParams;
  const result = await loadAlbumEngineDebug(albumId);

  if (!result) {
    return (
      <Container className="py-12">
        <h1 className="font-display text-2xl font-bold text-brand-text">
          Album Engine Debug
        </h1>
        <p className="mt-4 text-brand-muted">
          Nenhum álbum encontrado no banco de dados com fotos válidas.
        </p>
        <p className="mt-2 text-sm text-brand-muted">
          Crie um álbum em <code>/album/create</code> ou use{" "}
          <code>?album=&lt;uuid&gt;</code>.
        </p>
      </Container>
    );
  }

  const json = JSON.stringify(result.model, null, 2);

  return (
    <Container className="py-12">
      <div className="mb-6">
        <p className="mb-2 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          Desenvolvimento
        </p>
        <h1 className="font-display text-2xl font-bold text-brand-text">
          Album Engine Debug
        </h1>
        <p className="mt-2 text-sm text-brand-muted">
          Álbum: <code>{result.albumId}</code>
          {albumId ? " (via query param)" : " (mais recente com fotos)"}
        </p>
      </div>

      <pre className="overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface p-6 text-xs leading-relaxed text-brand-text shadow-sm">
        {json}
      </pre>
    </Container>
  );
}
