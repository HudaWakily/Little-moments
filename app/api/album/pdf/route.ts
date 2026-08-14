import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { loadAlbumRenderModelById } from "@/src/lib/album-debug/load-album-engine-debug";
import {
  generateAlbumPdf,
  storeTemporaryPdf,
} from "@/src/lib/album-pdf";

export const runtime = "nodejs";
export const maxDuration = 120;

const requestSchema = z.object({
  albumId: z.string().uuid(),
});

export async function POST(request: Request) {
  const requestId = randomUUID();

  try {
    console.log("[album-pdf:generate] request received", { requestId });

    const body = requestSchema.parse(await request.json());

    console.log("[album-pdf:generate] album lookup started", {
      requestId,
      albumId: body.albumId,
    });

    const loaded = await loadAlbumRenderModelById(body.albumId);

    if (!loaded) {
      console.warn("[album-pdf:generate] album not found", {
        requestId,
        albumId: body.albumId,
      });

      return NextResponse.json(
        { error: "Álbum não encontrado ou incompleto." },
        { status: 404 },
      );
    }

    console.log("[album-pdf:generate] rendering started", {
      requestId,
      albumId: body.albumId,
      pageCount: loaded.model.pageCount,
    });

    const pdf = await generateAlbumPdf(body.albumId, loaded.model);
    const token = randomUUID();

    console.log("[album-pdf:generate] rendering completed", {
      requestId,
      albumId: body.albumId,
      token,
      filename: pdf.filename,
      pageCount: pdf.pageCount,
      bytes: pdf.buffer.length,
    });

    storeTemporaryPdf({
      token,
      buffer: pdf.buffer,
      filename: pdf.filename,
      albumId: body.albumId,
    });

    const downloadUrl = `/api/album/pdf/download?token=${token}`;

    console.log("[album-pdf:generate] store completed", {
      requestId,
      token,
      downloadUrl,
      filename: pdf.filename,
    });

    return NextResponse.json({
      token,
      filename: pdf.filename,
      pageCount: pdf.pageCount,
      downloadUrl,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.warn("[album-pdf:generate] invalid request body", {
        requestId,
        issues: error.issues,
      });

      return NextResponse.json(
        { error: "Identificador de álbum inválido." },
        { status: 400 },
      );
    }

    console.error("[album-pdf:generate] generation failed", {
      requestId,
      error,
    });

    return NextResponse.json(
      {
        error:
          "Não foi possível gerar o PDF. Verifique se o servidor de impressão está disponível.",
      },
      { status: 500 },
    );
  }
}
